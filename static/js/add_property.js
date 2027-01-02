(function () {
    'use strict';

    var KEYS = { session: 'gn_demo_session_v1', props: 'gn_db_properties_v1' };
    var form = document.getElementById('apForm');
    var CATS = {};
    var AMEN = [];
    var photos = [];
    var selectedAmenities = {};
    var propertyId = form.getAttribute('data-property-id');

    function readJson(key, fallback) {
        try {
            var raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (error) {
            console.error('Unable to read saved property data.', error);
            return fallback;
        }
    }

    function writeJson(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Unable to save property data.', error);
            window.alert('This property could not be saved in this browser. Try fewer or smaller photos, then save again.');
            return false;
        }
    }

    function esc(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
        });
    }

    function formatRs(value) {
        var amount = Number(value);
        if (!value || isNaN(amount) || amount <= 0) return '';
        if (amount >= 10000000) return 'Rs. ' + (amount / 10000000).toFixed(amount % 10000000 === 0 ? 0 : 2).replace(/\.?0+$/, '') + ' Cr';
        if (amount >= 100000) return 'Rs. ' + (amount / 100000).toFixed(amount % 100000 === 0 ? 0 : 2).replace(/\.?0+$/, '') + ' Lakh';
        return 'Rs. ' + Math.round(amount).toLocaleString('en-IN');
    }

    try { CATS = JSON.parse(document.getElementById('gnCategoriesData').textContent || '{}'); } catch (error) { console.error('Unable to load property categories.', error); }
    try { AMEN = JSON.parse(document.getElementById('gnAmenitiesData').textContent || '[]'); } catch (error) { console.error('Unable to load amenities.', error); }

    var session = readJson(KEYS.session, null);
    var role = (document.body.getAttribute('data-role') || (session && session.role) || 'user').toLowerCase();
    var dashUrl = role === 'admin' ? '/admin-dashboard/' : (role === 'agent' ? '/agent-dashboard/' : '/user-dashboard/');
    document.getElementById('apBackLink').href = dashUrl;
    document.getElementById('apCancelBtn').href = dashUrl;
    document.getElementById('apRolePill').textContent = role;
    if (session) {
        document.getElementById('apContactName').value = session.name || '';
        document.getElementById('apContactPhone').value = session.phone || '';
    }

    var mainCat = document.getElementById('apMainCat');
    var subType = document.getElementById('apSubType');
    var district = document.getElementById('apDistrict');
    var palika = document.getElementById('apPalika');
    var palikaOther = document.getElementById('apPalikaOther');
    var mapUrl = document.getElementById('apMapUrl');
    var latitude = document.getElementById('apLatitude');
    var longitude = document.getElementById('apLongitude');
    var landmarkList = document.getElementById('apLandmarksList');
    var landmarkTemplate = document.getElementById('apLandmarkTpl');
    var previewHost = document.getElementById('apPreviews');

    function fillSubtypes(selectedValue) {
        var items = (CATS[mainCat.value] && CATS[mainCat.value].items) ? CATS[mainCat.value].items : [];
        subType.innerHTML = items.map(function (item) {
            return '<option value="' + esc(item.val) + '">' + esc(item.label) + '</option>';
        }).join('');
        if (selectedValue) subType.value = selectedValue;
    }

    function filterPalikas(selectedValue) {
        Array.prototype.forEach.call(palika.options, function (option) {
            if (!option.dataset.district) return;
            option.hidden = option.dataset.district !== district.value;
        });
        if (selectedValue) palika.value = selectedValue;
        else if (palika.selectedOptions[0] && palika.selectedOptions[0].dataset.district &&
            palika.selectedOptions[0].dataset.district !== district.value) palika.value = '';
        var isOther = palika.value === 'other';
        palikaOther.style.display = isOther ? '' : 'none';
        palikaOther.required = isOther;
    }

    function safeExternalUrl(value) {
        try {
            var url = new URL(value);
            return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
        } catch (error) {
            return '';
        }
    }

    function updateMap() {
        var lat = Number(latitude.value);
        var lon = Number(longitude.value);
        var mapFrame = document.getElementById('apMapPreview');
        var openMap = document.getElementById('apOpenMap');
        var palikaLabel = palikaOther.value.trim() || (palika.selectedOptions[0] ? palika.selectedOptions[0].text : '');
        var districtLabel = district.selectedOptions[0] ? district.selectedOptions[0].text : '';
        var place = [document.getElementById('apLandmark').value, document.getElementById('apLocality').value, palikaLabel, districtLabel].filter(Boolean).join(', ');
        var coordLink = 'https://www.openstreetmap.org/?mlat=' + encodeURIComponent(latitude.value) + '&mlon=' + encodeURIComponent(longitude.value) + '#map=17/' + encodeURIComponent(latitude.value) + '/' + encodeURIComponent(longitude.value);
        if (latitude.value && longitude.value && isFinite(lat) && isFinite(lon)) {
            var pad = 0.003;
            var frameUrl = 'https://www.openstreetmap.org/export/embed.html?bbox=' +
                encodeURIComponent((lon - pad) + ',' + (lat - pad) + ',' + (lon + pad) + ',' + (lat + pad)) +
                '&layer=mapnik&marker=' + encodeURIComponent(lat + ',' + lon);
            if (mapFrame.getAttribute('src') !== frameUrl) mapFrame.src = frameUrl;
            openMap.href = coordLink;
        } else {
            if (mapFrame.hasAttribute('src')) mapFrame.removeAttribute('src');
            openMap.href = safeExternalUrl(mapUrl.value) || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place));
        }
        openMap.target = '_blank';
        openMap.rel = 'noopener';
    }

    function renderAmenities(filterText) {
        var query = (filterText || '').toLowerCase().trim();
        document.getElementById('apAmenGroups').innerHTML = AMEN.map(function (group, groupIndex) {
            var items = group.items.filter(function (item) {
                return !query || item.label.toLowerCase().indexOf(query) !== -1 || group.title.toLowerCase().indexOf(query) !== -1;
            });
            if (!items.length) return '';
            var isOpen = query ? true : (group.open || groupIndex === 0);
            var selectedInGroup = items.filter(function (item) { return !!selectedAmenities[item.key]; }).length;
            var countText = selectedInGroup ? (selectedInGroup + ' / ' + items.length) : String(items.length);
            var chips = items.map(function (item) {
                var checked = selectedAmenities[item.key] ? ' checked' : '';
                var active = selectedAmenities[item.key] ? ' is-on' : '';
                return '<label class="ap-chk-chip' + active + '"><input type="checkbox" data-amen="' + esc(item.key) + '"' + checked + '> ' + esc(item.label) + '</label>';
            }).join('');
            return '<details class="ap-amen-group"' + (isOpen ? ' open' : '') + '><summary><span>' + esc(group.title) + '</span><span style="color:#64748b;font-size:11px;">' + countText + '</span></summary><div class="ap-chip-row">' + chips + '</div></details>';
        }).join('') || '<div class="gn-db-empty">No matching amenities.</div>';
    }

    function addLandmarkRow(value) {
        var fragment = landmarkTemplate.content.cloneNode(true);
        landmarkList.appendChild(fragment);
        var row = landmarkList.lastElementChild;
        if (value) {
            row.querySelector('.ap-lm-cat').value = value.category || 'landmark';
            row.querySelector('.ap-lm-name').value = value.name || '';
            row.querySelector('.ap-lm-dist').value = value.distance || '';
            row.querySelector('.ap-lm-map').value = value.mapUrl || '';
            if (value.photo) {
                var image = row.querySelector('.ap-landmark-photo');
                image.src = value.photo;
                image.hidden = false;
            }
            row.querySelector('.ap-lm-photo-url').value = value.photoUrl || '';
        }
        updateLandmarkMapLink(row);
    }

    function updateLandmarkMapLink(row) {
        var name = row.querySelector('.ap-lm-name').value.trim();
        var directUrl = safeExternalUrl(row.querySelector('.ap-lm-map').value.trim());
        var palikaText = palikaOther.value.trim() || (palika.selectedOptions[0] ? palika.selectedOptions[0].text : '');
        var districtText = district.selectedOptions[0] ? district.selectedOptions[0].text : '';
        var location = [document.getElementById('apLocality').value, palikaText, districtText].filter(Boolean).join(', ');
        row.querySelector('.ap-lm-open-map').href = directUrl || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([name, location].filter(Boolean).join(', ')));
    }

    function updateWaterSupplyLabel() {
        var checked = Array.prototype.map.call(document.querySelectorAll('input[name="water_supply"]:checked'), function (input) {
            return input.parentElement.querySelector('span').textContent.trim();
        });
        document.getElementById('apWaterSummary').textContent = checked.length ? checked.join(', ') : 'Choose one or more';
        document.getElementById('sumWaterSupply').textContent = checked.length ? checked.length + ' selected' : 'None';
    }

    function renderPhotos() {
        previewHost.innerHTML = photos.map(function (src, index) {
            return '<div class="ap-prev-item" draggable="true" data-photo-index="' + index + '"><img src="' + esc(src) + '" alt="Property photo ' + (index + 1) + '"><button type="button" data-rm-photo="' + index + '" aria-label="Remove photo">&times;</button></div>';
        }).join('');
        updateSummary();
    }

    function imageData(file) {
        return new Promise(function (resolve, reject) {
            var reader = new FileReader();
            reader.onerror = function () { reject(new Error('Could not read the selected image.')); };
            reader.onload = function () {
                var image = new Image();
                image.onerror = function () { reject(new Error('The selected file is not a readable image.')); };
                image.onload = function () {
                    var scale = Math.min(1, 1200 / image.width, 900 / image.height);
                    var canvas = document.createElement('canvas');
                    canvas.width = Math.round(image.width * scale);
                    canvas.height = Math.round(image.height * scale);
                    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
                    resolve(canvas.toDataURL('image/jpeg', 0.82));
                };
                image.src = reader.result;
            };
            reader.readAsDataURL(file);
        });
    }

    function addPhotoFiles(files) {
        var imageFiles = Array.prototype.filter.call(files || [], function (file) { return file.type.indexOf('image/') === 0; });
        var room = Math.max(0, 8 - photos.length);
        Promise.all(imageFiles.slice(0, room).map(imageData)).then(function (results) {
            photos = photos.concat(results);
            renderPhotos();
            if (imageFiles.length > room) window.alert('Only 8 property photos can be added.');
        }).catch(function (error) {
            console.error('Unable to process property photo.', error);
            window.alert(error.message);
        });
    }

    function readProperty(property) {
        var values = {
            apTitle: property.title,
            apIntent: property.intent,
            apBadge: property.badge,
            apPrice: property.priceNum || '',
            apPriceUnit: property.priceUnit || 'total',
            apNegotiable: property.negotiable || 'yes',
            apArea: property.areaValue || '',
            apAreaUnit: property.areaUnit || 'aana',
            apBuiltArea: property.builtArea,
            apRooms: property.rooms,
            apBaths: property.baths,
            apParking: property.parking,
            apStoreys: property.storeys,
            apFacing: property.facing,
            apFurnishing: property.furnishing,
            apRoadType: property.roadType,
            apRoadWidth: property.roadWidth,
            apPossession: property.possession,
            apOwnership: property.ownership,
            apStructure: property.structure,
            apDistrict: property.district,
            apLocality: property.locality,
            apLandmark: property.address,
            apMapUrl: property.mapUrl,
            apLatitude: property.latitude,
            apLongitude: property.longitude,
            apDesc: property.description,
            apContactName: property.contactName,
            apContactPhone: property.contactPhone,
            apContactEmail: property.contactEmail
        };
        Object.keys(values).forEach(function (id) {
            var input = document.getElementById(id);
            if (input && values[id] != null) input.value = values[id];
        });
        mainCat.value = property.mainCategory || mainCat.value;
        fillSubtypes(property.category);
        filterPalikas(property.palika === 'other' ? 'other' : property.palika);
        if (property.palika === 'other') palikaOther.value = property.palikaName || '';
        (property.waterSupply || []).forEach(function (value) {
            var input = document.querySelector('input[name="water_supply"][value="' + value + '"]');
            if (input) {
                input.checked = true;
                input.closest('.ap-water-option').classList.add('is-selected');
            }
        });
        (property.commutes || []).forEach(function (value) {
            var input = document.querySelector('input[name="commute"][value="' + value + '"]');
            if (input) {
                input.checked = true;
                input.closest('.ap-chk-chip').classList.add('is-on');
            }
        });
        (property.amenities || []).forEach(function (key) { selectedAmenities[key] = true; });
        (property.landmarks || []).forEach(addLandmarkRow);
        photos = property.photos || (property.img ? [property.img] : []);
        document.getElementById('apBadge').value = property.badge || '';
        updateWaterSupplyLabel();
        renderAmenities('');
        renderPhotos();
    }

    function updateSummary() {
        var priceRaw = document.getElementById('apPrice').value;
        var price = formatRs(priceRaw);
        var priceUnit = document.getElementById('apPriceUnit');
        if (price && priceUnit.value !== 'total') price += ' ' + priceUnit.options[priceUnit.selectedIndex].text;
        document.getElementById('apPriceHint').textContent = price;
        var intentText = document.getElementById('apIntent').selectedOptions[0].text;
        var catText = mainCat.selectedOptions[0].text;
        document.getElementById('sumIntent').textContent = intentText;
        document.getElementById('sumCat').textContent = catText;
        document.getElementById('sumLiveBadge').textContent = intentText;
        document.getElementById('sumLiveCat').textContent = catText;
        document.getElementById('sumLivePrice').textContent = price || 'Rs. —';
        document.getElementById('sumType').textContent = subType.selectedOptions[0] ? subType.selectedOptions[0].text : '-';
        document.getElementById('sumPrice').textContent = price || '-';
        var location = [document.getElementById('apLocality').value.trim(), palikaOther.value.trim() || (palika.value && palika.value !== 'other' ? palika.selectedOptions[0].text : ''), district.selectedOptions[0].text].filter(Boolean).join(', ');
        document.getElementById('sumLoc').textContent = location || '-';
        document.getElementById('sumPreviewLoc').textContent = location || 'Location will appear here';
        document.getElementById('sumTitle').textContent = document.getElementById('apTitle').value.trim() || 'Your property title';
        document.getElementById('apAmenCount').textContent = Object.keys(selectedAmenities).length;
        document.getElementById('sumAmen').textContent = Object.keys(selectedAmenities).length;
        document.getElementById('sumPhotos').textContent = photos.length;
        updateWaterSupplyLabel();
        document.getElementById('sumImage').src = photos[0] || '/static/img/service-1.jpg';
        landmarkList.querySelectorAll('.ap-lm-row').forEach(updateLandmarkMapLink);
        updateMap();
    }

    mainCat.addEventListener('change', function () { fillSubtypes(); updateSummary(); });
    district.addEventListener('change', function () { filterPalikas(); updateSummary(); });
    palika.addEventListener('change', function () { filterPalikas(); updateSummary(); });
    document.getElementById('apAmenSearch').addEventListener('input', function () { renderAmenities(this.value); });
    var waterToggle = document.getElementById('apWaterToggle');
    var waterMenu = document.getElementById('apWaterMenu');
    waterToggle.addEventListener('click', function () {
        var isExpanded = waterToggle.getAttribute('aria-expanded') === 'true';
        waterToggle.setAttribute('aria-expanded', String(!isExpanded));
        waterMenu.hidden = isExpanded;
    });
    waterMenu.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            waterMenu.hidden = true;
            waterToggle.setAttribute('aria-expanded', 'false');
            waterToggle.focus();
        }
    });
    document.addEventListener('change', function (event) {
        var target = event.target;
        if (target.matches('[data-amen]')) {
            if (target.checked) selectedAmenities[target.dataset.amen] = true;
            else delete selectedAmenities[target.dataset.amen];
            target.closest('.ap-chk-chip').classList.toggle('is-on', target.checked);
            updateSummary();
        } else if (target.matches('input[name="commute"]')) {
            target.closest('.ap-chk-chip').classList.toggle('is-on', target.checked);
        } else if (target.matches('input[name="water_supply"]')) {
            target.closest('.ap-water-option').classList.toggle('is-selected', target.checked);
            updateWaterSupplyLabel();
            updateSummary();
        } else if (target.matches('.ap-lm-photo-input')) {
            var row = target.closest('.ap-lm-row');
            if (target.files && target.files[0]) {
                imageData(target.files[0]).then(function (src) {
                    var image = row.querySelector('.ap-landmark-photo');
                    image.src = src;
                    image.hidden = false;
                }).catch(function (error) { window.alert(error.message); });
            }
        } else if (target.matches('.ap-lm-photo-url')) {
            var photoRow = target.closest('.ap-lm-row');
            var photoPreview = photoRow.querySelector('.ap-landmark-photo');
            var photoUrl = safeExternalUrl(target.value);
            photoPreview.src = photoUrl;
            photoPreview.hidden = !photoUrl;
        } else if (target.id === 'apCameraInput' || target.id === 'apPhotosInput') {
            addPhotoFiles(target.files);
            target.value = '';
        }
    });
    document.addEventListener('click', function (event) {
        if (!event.target.closest('#apWaterSelect')) {
            waterMenu.hidden = true;
            waterToggle.setAttribute('aria-expanded', 'false');
        }
    });

    document.getElementById('apAddLandmarkBtn').addEventListener('click', function () { addLandmarkRow(); });
    landmarkList.addEventListener('click', function (event) {
        var removeButton = event.target.closest('.ap-lm-rm');
        if (removeButton) removeButton.closest('.ap-lm-row').remove();
    });
    landmarkList.addEventListener('input', function (event) {
        var row = event.target.closest('.ap-lm-row');
        if (row) updateLandmarkMapLink(row);
        updateSummary();
    });

    previewHost.addEventListener('click', function (event) {
        var button = event.target.closest('[data-rm-photo]');
        if (!button) return;
        photos.splice(Number(button.dataset.rmPhoto), 1);
        renderPhotos();
    });
    var draggedPhoto = null;
    previewHost.addEventListener('dragstart', function (event) {
        var item = event.target.closest('[data-photo-index]');
        if (!item) return;
        draggedPhoto = Number(item.dataset.photoIndex);
        event.dataTransfer.effectAllowed = 'move';
    });
    previewHost.addEventListener('dragover', function (event) { if (event.target.closest('[data-photo-index]')) event.preventDefault(); });
    previewHost.addEventListener('drop', function (event) {
        var item = event.target.closest('[data-photo-index]');
        if (!item || draggedPhoto === null) return;
        event.preventDefault();
        var moved = photos.splice(draggedPhoto, 1)[0];
        var targetIndex = Number(item.dataset.photoIndex);
        if (draggedPhoto < targetIndex) targetIndex -= 1;
        photos.splice(targetIndex, 0, moved);
        draggedPhoto = null;
        renderPhotos();
    });
    var uploadBox = document.getElementById('apUploadBox');
    uploadBox.addEventListener('dragover', function (event) { event.preventDefault(); uploadBox.classList.add('is-dragging'); });
    uploadBox.addEventListener('dragleave', function () { uploadBox.classList.remove('is-dragging'); });
    uploadBox.addEventListener('drop', function (event) {
        event.preventDefault();
        uploadBox.classList.remove('is-dragging');
        addPhotoFiles(event.dataTransfer.files);
    });

    document.getElementById('apUseLocation').addEventListener('click', function () {
        var message = document.getElementById('apGeoMessage');
        if (!navigator.geolocation) {
            message.textContent = 'Location is not supported by this browser.';
            return;
        }
        message.textContent = 'Finding your location...';
        navigator.geolocation.getCurrentPosition(function (position) {
            latitude.value = position.coords.latitude.toFixed(6);
            longitude.value = position.coords.longitude.toFixed(6);
            mapUrl.value = 'https://www.openstreetmap.org/?mlat=' + latitude.value + '&mlon=' + longitude.value;
            message.textContent = 'Current location added. Adjust the pin coordinates if needed.';
            updateSummary();
        }, function (error) {
            message.textContent = error.code === 1 ? 'Allow location access in your browser to use this option.' : 'Could not get your location. Paste a map share link or coordinates.';
        }, { enableHighAccuracy: true, timeout: 10000 });
    });

    [
        'apIntent', 'apBadge', 'apSubType', 'apPrice', 'apPriceUnit', 'apDistrict', 'apLocality',
        'apTitle', 'apArea', 'apAreaUnit', 'apBuiltArea', 'apRooms', 'apBaths', 'apFacing',
        'apMapUrl', 'apLatitude', 'apLongitude', 'apLandmark', 'apPalikaOther'
    ].forEach(function (id) {
        var input = document.getElementById(id);
        if (input) {
            input.addEventListener('input', updateSummary);
            input.addEventListener('change', updateSummary);
        }
    });
    document.addEventListener('change', function (event) {
        if (event.target.matches('input[name="commute"]')) updateSummary();
    });

    if (propertyId) {
        var existing = readJson(KEYS.props, []).find(function (property) { return property.id === propertyId; });
        if (!existing) {
            window.alert('This listing was not found in this browser. It may have been created on another device.');
            window.location.href = dashUrl;
            return;
        }
        readProperty(existing);
    } else {
        fillSubtypes();
        filterPalikas();
        renderAmenities('');
        addLandmarkRow();
    }
    updateSummary();

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        var action = event.submitter ? event.submitter.value : 'publish';
        var isDraft = action === 'draft';
        var title = document.getElementById('apTitle').value.trim();
        if (!isDraft) {
            if (!form.reportValidity()) return;
            if (palika.value === 'other' && !palikaOther.value.trim()) {
                palikaOther.setCustomValidity('Enter the palika name.');
                palikaOther.reportValidity();
                palikaOther.setCustomValidity('');
                return;
            }
        }
        var props = readJson(KEYS.props, []);
        var current = propertyId ? props.find(function (property) { return property.id === propertyId; }) : null;
        var priceValue = document.getElementById('apPrice').value;
        var priceUnit = document.getElementById('apPriceUnit').value;
        var priceUnitLabel = document.getElementById('apPriceUnit').selectedOptions[0].text;
        var priceText = formatRs(priceValue) || (priceValue ? 'Rs. ' + priceValue : '');
        if (priceUnit !== 'total' && priceText) priceText += ' ' + priceUnitLabel;
        var areaValue = document.getElementById('apArea').value.trim();
        var areaUnit = document.getElementById('apAreaUnit');
        var areaText = areaValue ? areaValue + ' ' + areaUnit.selectedOptions[0].text : '';
        var landmarks = [];
        landmarkList.querySelectorAll('.ap-lm-row').forEach(function (row) {
            var name = row.querySelector('.ap-lm-name').value.trim();
            if (name) {
                landmarks.push({
                    category: row.querySelector('.ap-lm-cat').value,
                    name: name,
                    distance: row.querySelector('.ap-lm-dist').value.trim(),
                    mapUrl: row.querySelector('.ap-lm-map').value.trim(),
                    photo: row.querySelector('.ap-landmark-photo').src && !row.querySelector('.ap-landmark-photo').hidden ? row.querySelector('.ap-landmark-photo').src : '',
                    photoUrl: row.querySelector('.ap-lm-photo-url').value.trim()
                });
            }
        });
        var commutes = Array.prototype.map.call(document.querySelectorAll('input[name="commute"]:checked'), function (input) { return input.value; });
        var waterSupply = Array.prototype.map.call(document.querySelectorAll('input[name="water_supply"]:checked'), function (input) { return input.value; });
        var status = isDraft ? 'draft' : (role === 'admin' ? 'approved' : 'pending');
        var property = current || { id: 'GN-' + Date.now(), createdAt: new Date().toISOString() };
        var fields = {
            title: title,
            intent: document.getElementById('apIntent').value,
            badge: document.getElementById('apBadge').value,
            mainCategory: mainCat.value,
            category: subType.value,
            price: priceText,
            priceNum: Number(priceValue) || 0,
            priceUnit: priceUnit,
            negotiable: document.getElementById('apNegotiable').value,
            location: [document.getElementById('apLocality').value.trim(), palikaOther.value.trim() || (palika.value && palika.value !== 'other' ? palika.selectedOptions[0].text : ''), district.selectedOptions[0].text].filter(Boolean).join(', '),
            district: district.value,
            palika: palika.value,
            palikaName: palika.value === 'other' ? palikaOther.value.trim() : '',
            locality: document.getElementById('apLocality').value.trim(),
            address: document.getElementById('apLandmark').value.trim(),
            mapUrl: mapUrl.value.trim(),
            latitude: latitude.value,
            longitude: longitude.value,
            area: areaText,
            areaValue: areaValue,
            areaUnit: areaUnit.value,
            builtArea: document.getElementById('apBuiltArea').value,
            rooms: document.getElementById('apRooms').value,
            baths: document.getElementById('apBaths').value,
            parking: document.getElementById('apParking').value.trim(),
            storeys: document.getElementById('apStoreys').value.trim(),
            facing: document.getElementById('apFacing').value,
            furnishing: document.getElementById('apFurnishing').value,
            roadType: document.getElementById('apRoadType').value,
            roadWidth: document.getElementById('apRoadWidth').value,
            possession: document.getElementById('apPossession').value,
            waterSupply: waterSupply,
            ownership: document.getElementById('apOwnership').value,
            structure: document.getElementById('apStructure').value,
            commutes: commutes,
            amenities: Object.keys(selectedAmenities),
            landmarks: landmarks,
            description: document.getElementById('apDesc').value.trim(),
            contactName: document.getElementById('apContactName').value.trim(),
            contactPhone: document.getElementById('apContactPhone').value.trim(),
            contactEmail: document.getElementById('apContactEmail').value.trim(),
            status: status,
            ownerRole: property.ownerRole || role,
            ownerName: property.ownerName || (session && session.name) || document.getElementById('apContactName').value.trim() || 'User',
            img: photos[0] || '/static/img/service-1.jpg',
            photos: photos
        };
        Object.keys(fields).forEach(function (key) { property[key] = fields[key]; });
        if (!current) props.unshift(property);
        if (!writeJson(KEYS.props, props)) return;
        window.location.href = dashUrl;
    });
})();
