(function () {
    'use strict';

    var KEYS = {
        session: 'gn_demo_session_v1',
        props: 'gn_db_properties_v1'
    };

    function readJson(k, fb) {
        try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
    }
    function writeJson(k, v) {
        try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
    }
    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function formatRs(val) {
        var n = Number(val);
        if (!val || isNaN(n) || n <= 0) return '';
        if (n >= 10000000) return 'Rs. ' + (n / 10000000).toFixed(n % 10000000 === 0 ? 0 : 2).replace(/\.?0+$/, '') + ' Cr';
        if (n >= 100000) return 'Rs. ' + (n / 100000).toFixed(n % 100000 === 0 ? 0 : 2).replace(/\.?0+$/, '') + ' Lakh';
        return 'Rs. ' + Math.round(n).toLocaleString('en-IN');
    }

    var CATS = {};
    var AMEN = [];
    try { CATS = JSON.parse(document.getElementById('gnCategoriesData').textContent || '{}'); } catch (e) {}
    try { AMEN = JSON.parse(document.getElementById('gnAmenitiesData').textContent || '[]'); } catch (e) {}

    // Sync role from session if present
    var session = readJson(KEYS.session, null);
    var role = (document.body.getAttribute('data-role') || (session && session.role) || 'user').toLowerCase();
    var dashUrl = role === 'admin' ? '/admin-dashboard/' : (role === 'agent' ? '/agent-dashboard/' : '/user-dashboard/');
    var backLink = document.getElementById('apBackLink');
    var cancelBtn = document.getElementById('apCancelBtn');
    if (backLink) backLink.href = dashUrl;
    if (cancelBtn) cancelBtn.href = dashUrl;
    var rolePill = document.getElementById('apRolePill');
    if (rolePill) rolePill.textContent = role;
    if (session) {
        var cn = document.getElementById('apContactName');
        var cp = document.getElementById('apContactPhone');
        if (cn && !cn.value) cn.value = session.name || '';
        if (cp && !cp.value) cp.value = session.phone || '';
    }

    // Dynamic Category -> Subtype dropdown
    var mainCat = document.getElementById('apMainCat');
    var subType = document.getElementById('apSubType');
    function fillSubtypes() {
        var items = (CATS[mainCat.value] && CATS[mainCat.value].items) ? CATS[mainCat.value].items : [];
        subType.innerHTML = items.map(function (it) {
            return '<option value="' + esc(it.val) + '">' + esc(it.label) + '</option>';
        }).join('');
        updateSummary();
    }
    mainCat.addEventListener('change', fillSubtypes);
    fillSubtypes();

    // Render ALL 9 amenity groups / 106 items from constants.py
    var amenHost = document.getElementById('apAmenGroups');
    var selectedAmenities = {};
    function renderAmenities(filterText) {
        var q = (filterText || '').toLowerCase().trim();
        amenHost.innerHTML = AMEN.map(function (g, gi) {
            var items = g.items.filter(function (it) {
                return !q || it.label.toLowerCase().indexOf(q) !== -1 || g.title.toLowerCase().indexOf(q) !== -1;
            });
            if (!items.length) return '';
            var isOpen = q ? true : (g.open || gi === 0);
            var chips = items.map(function (it) {
                var chk = selectedAmenities[it.key] ? ' checked' : '';
                var cls = selectedAmenities[it.key] ? ' is-on' : '';
                return '<label class="ap-chk-chip' + cls + '"><input type="checkbox" data-amen="' + esc(it.key) + '"' + chk + '> ' + esc(it.label) + '</label>';
            }).join('');
            return '<details class="ap-amen-group"' + (isOpen ? ' open' : '') + '>' +
                '<summary><span>' + esc(g.title) + '</span><span style="color:#64748b;font-size:11px;">' + items.length + '</span></summary>' +
                '<div class="ap-chip-row">' + chips + '</div></details>';
        }).join('') || '<div class="gn-db-empty">No matching amenities.</div>';
    }
    renderAmenities('');

    document.getElementById('apAmenSearch').addEventListener('input', function () {
        renderAmenities(this.value);
    });
    document.addEventListener('change', function (e) {
        var t = e.target;
        if (t.matches('[data-amen]')) {
            var k = t.getAttribute('data-amen');
            if (t.checked) selectedAmenities[k] = true;
            else delete selectedAmenities[k];
            t.closest('.ap-chk-chip').classList.toggle('is-on', t.checked);
            updateSummary();
        } else if (t.matches('input[name="commute"]')) {
            t.closest('.ap-chk-chip').classList.toggle('is-on', t.checked);
        }
    });

    // Nearby landmarks repeater
    var lmList = document.getElementById('apLandmarksList');
    var lmTpl = document.getElementById('apLandmarkTpl');
    function addLandmarkRow() {
        var node = lmTpl.content.cloneNode(true);
        lmList.appendChild(node);
    }
    addLandmarkRow();
    document.getElementById('apAddLandmarkBtn').addEventListener('click', addLandmarkRow);
    lmList.addEventListener('click', function (e) {
        if (e.target.closest('.ap-lm-rm')) {
            e.target.closest('.ap-lm-row').remove();
        }
    });

    // Photo preview upload
    var photos = [];
    var prevHost = document.getElementById('apPreviews');
    function renderPreviews() {
        prevHost.innerHTML = photos.map(function (src, i) {
            return '<div class="ap-prev-item"><img src="' + src + '" alt=""><button type="button" data-rm-photo="' + i + '">&times;</button></div>';
        }).join('');
        updateSummary();
    }
    document.getElementById('apPhotosInput').addEventListener('change', function () {
        Array.prototype.slice.call(this.files || []).slice(0, 8).forEach(function (file) {
            var reader = new FileReader();
            reader.onload = function (ev) {
                photos.push(ev.target.result);
                renderPreviews();
            };
            reader.readAsDataURL(file);
        });
    });
    prevHost.addEventListener('click', function (e) {
        var b = e.target.closest('[data-rm-photo]');
        if (!b) return;
        photos.splice(Number(b.getAttribute('data-rm-photo')), 1);
        renderPreviews();
    });

    // Live Summary + Price Hint
    function updateSummary() {
        var pRaw = document.getElementById('apPrice').value;
        var pFmt = formatRs(pRaw);
        document.getElementById('apPriceHint').textContent = pFmt;
        var intentSel = document.getElementById('apIntent');
        document.getElementById('sumIntent').textContent = intentSel.options[intentSel.selectedIndex].text;
        document.getElementById('sumCat').textContent = mainCat.options[mainCat.selectedIndex].text;
        document.getElementById('sumType').textContent = subType.options[subType.selectedIndex] ? subType.options[subType.selectedIndex].text : '-';
        document.getElementById('sumPrice').textContent = pFmt || '-';
        var dist = document.getElementById('apDistrict').value;
        var loc = document.getElementById('apLocality').value.trim();
        document.getElementById('sumLoc').textContent = loc ? loc + ', ' + dist : dist;
        var amenCount = Object.keys(selectedAmenities).length;
        document.getElementById('apAmenCount').textContent = amenCount;
        document.getElementById('sumAmen').textContent = amenCount;
        document.getElementById('sumPhotos').textContent = photos.length;
    }
    ['apIntent', 'apSubType', 'apPrice', 'apDistrict', 'apLocality'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.addEventListener('input', updateSummary);
        if (el) el.addEventListener('change', updateSummary);
    });
    updateSummary();

    // Submit -> save to gn_db_properties_v1 and return to role dashboard
    document.getElementById('apForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var title = document.getElementById('apTitle').value.trim();
        var priceRaw = document.getElementById('apPrice').value.trim();
        var loc = document.getElementById('apLocality').value.trim();
        if (!title || !priceRaw || !loc) {
            alert('Please fill Title, Price, and Locality.');
            return;
        }
        var district = document.getElementById('apDistrict').value;
        var unitSel = document.getElementById('apPriceUnit');
        var unitTxt = unitSel.value === 'total' ? '' : ' ' + unitSel.options[unitSel.selectedIndex].text;
        var areaVal = document.getElementById('apArea').value.trim();
        var areaUnitSel = document.getElementById('apAreaUnit');
        var areaTxt = areaVal ? areaVal + ' ' + areaUnitSel.options[areaUnitSel.selectedIndex].text : '';

        var landmarks = [];
        lmList.querySelectorAll('.ap-lm-row').forEach(function (row) {
            var n = row.querySelector('.ap-lm-name').value.trim();
            if (n) {
                landmarks.push({
                    category: row.querySelector('.ap-lm-cat').value,
                    name: n,
                    distance: row.querySelector('.ap-lm-dist').value.trim()
                });
            }
        });
        var commutes = [];
        document.querySelectorAll('input[name="commute"]:checked').forEach(function (c) { commutes.push(c.value); });

        var props = readJson(KEYS.props, []);
        props.unshift({
            id: 'GN-' + Math.floor(4100 + Math.random() * 5800),
            title: title,
            intent: document.getElementById('apIntent').value,
            badge: document.getElementById('apBadge').value,
            mainCategory: mainCat.value,
            category: subType.value,
            price: (formatRs(priceRaw) || ('Rs. ' + priceRaw)) + unitTxt,
            priceNum: Number(priceRaw) || 0,
            location: loc + ', ' + district.charAt(0).toUpperCase() + district.slice(1),
            area: areaTxt,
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
            water: document.getElementById('apWater').value,
            ownership: document.getElementById('apOwnership').value,
            structure: document.getElementById('apStructure').value,
            commutes: commutes,
            amenities: Object.keys(selectedAmenities),
            landmarks: landmarks,
            description: document.getElementById('apDesc').value.trim(),
            status: role === 'admin' ? 'approved' : 'pending',
            ownerRole: role,
            ownerName: (session && session.name) || document.getElementById('apContactName').value.trim() || 'User',
            img: photos[0] || ('/static/img/service-' + (Math.floor(Math.random() * 6) + 1) + '.jpg')
        });
        writeJson(KEYS.props, props);
        window.location.href = dashUrl;
    });
})();
