(function () {
    'use strict';

    var ROLE = (document.body.getAttribute('data-role') || 'user').toLowerCase();
    var KEYS = {
        session: 'gn_demo_session_v1',
        props: 'gn_db_properties_v1',
        agents: 'gn_db_agents_v1',
        customers: 'gn_db_customers_v1',
        inquiries: 'gn_db_inquiries_v1',
        favs: 'gn_favorites_v1',
        saved: 'gn_lw_saved_filters_v1'
    };

    function readJson(key, fallback) {
        try {
            var raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) { return fallback; }
    }
    function writeJson(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    var CATS = {};
    try {
        var cEl = document.getElementById('gnCategoriesData');
        if (cEl && cEl.textContent) CATS = JSON.parse(cEl.textContent);
    } catch (e) {}

    function seedData() {
        if (!localStorage.getItem(KEYS.props)) {
            writeJson(KEYS.props, [
                { id: 'GN-4021', title: 'Budhanilkantha Modern Bungalow', intent: 'sale', mainCategory: 'residential', category: 'house', price: 'Rs. 3.65 Cr', location: 'Budhanilkantha, Kathmandu', facing: 'south_east', area: '6 Aana', status: 'approved', ownerRole: 'agent', ownerName: 'Ramesh Gurung', img: '/static/img/service-1.jpg' },
                { id: 'GN-4022', title: 'Sanepa Bright 2BHK Flat', intent: 'rent', mainCategory: 'residential', category: 'apartment', price: 'Rs. 42,000 / mo', location: 'Sanepa, Lalitpur', facing: 'south', area: '1,100 Sq.Ft.', status: 'approved', ownerRole: 'agent', ownerName: 'Ramesh Gurung', img: '/static/img/service-2.jpg' },
                { id: 'GN-4023', title: 'Suryabinayak Highway Plot', intent: 'sale', mainCategory: 'land_cat', category: 'commercial_plot', price: 'Rs. 62 Lakh / Aana', location: 'Suryabinayak, Bhaktapur', facing: 'east', area: '10 Aana', status: 'pending', ownerRole: 'agent', ownerName: 'Sita Thapa', img: '/static/img/service-3.jpg' },
                { id: 'GN-4024', title: 'Kupondole IT Office Suite', intent: 'rent', mainCategory: 'commercial_cat', category: 'office', price: 'Rs. 85,000 / mo', location: 'Kupondole, Lalitpur', facing: 'east', area: '1,500 Sq.Ft.', status: 'approved', ownerRole: 'admin', ownerName: 'Ghar Niwas Admin', img: '/static/img/service-4.jpg' },
                { id: 'GN-4025', title: 'Imadol Newly Built 4BHK', intent: 'sale', mainCategory: 'residential', category: 'house', price: 'Rs. 2.65 Cr', location: 'Imadol, Lalitpur', facing: 'south_west', area: '4.5 Aana', status: 'pending', ownerRole: 'user', ownerName: 'Aarav Shrestha', img: '/static/img/service-5.jpg' }
            ]);
        }
        if (!localStorage.getItem(KEYS.agents)) {
            writeJson(KEYS.agents, [
                { id: 'AG-101', name: 'Ramesh Gurung', phone: '9800000002', email: 'ramesh@gharniwas.com.np', area: 'Kathmandu & Lalitpur', status: 'active', perms: { addCustomer: true, addProperty: true, approveProperty: false, manageInquiries: true } },
                { id: 'AG-102', name: 'Sita Thapa', phone: '9841000202', email: 'sita@gharniwas.com.np', area: 'Bhaktapur', status: 'active', perms: { addCustomer: true, addProperty: true, approveProperty: false, manageInquiries: true } },
                { id: 'AG-103', name: 'Bikash Rai', phone: '9851000303', email: 'bikash@gharniwas.com.np', area: 'Pokhara', status: 'active', perms: { addCustomer: false, addProperty: true, approveProperty: false, manageInquiries: true } }
            ]);
        }
        if (!localStorage.getItem(KEYS.customers)) {
            writeJson(KEYS.customers, [
                { id: 'CU-201', name: 'Aarav Shrestha', phone: '9800000003', email: 'aarav@example.com', interest: 'Buy House (Kathmandu)', budget: 'Rs. 2 - 4 Cr', addedBy: 'Ramesh Gurung', status: 'active' },
                { id: 'CU-202', name: 'Prisha Maharjan', phone: '9813004455', email: 'prisha@example.com', interest: 'Rent 2BHK (Lalitpur)', budget: 'Rs. 45,000 / mo', addedBy: 'Ramesh Gurung', status: 'active' },
                { id: 'CU-203', name: 'Niraj Adhikari', phone: '9849223344', email: '', interest: 'Commercial Land (Bhaktapur)', budget: 'Rs. 5 Cr', addedBy: 'Sita Thapa', status: 'active' }
            ]);
        }
        if (!localStorage.getItem(KEYS.inquiries)) {
            writeJson(KEYS.inquiries, [
                { id: 'IN-301', property: 'Budhanilkantha Modern Bungalow', customer: 'Aarav Shrestha', phone: '9800000003', type: 'Site Visit', date: '2026-12-31', assignedTo: 'Ramesh Gurung', status: 'scheduled' },
                { id: 'IN-302', property: 'Sanepa Bright 2BHK Flat', customer: 'Prisha Maharjan', phone: '9813004455', type: 'Callback Request', date: '2026-12-30', assignedTo: 'Ramesh Gurung', status: 'new' },
                { id: 'IN-303', property: 'Suryabinayak Highway Plot', customer: 'Niraj Adhikari', phone: '9849223344', type: 'Price Inquiry', date: '2026-12-29', assignedTo: 'Sita Thapa', status: 'completed' }
            ]);
        }
    }
    seedData();

    var defaultUsers = {
        admin: { name: 'Ghar Niwas Admin', phone: '9800000001', role: 'admin' },
        agent: { name: 'Ramesh Gurung', phone: '9800000002', role: 'agent' },
        user: { name: 'Aarav Shrestha', phone: '9800000003', role: 'user' }
    };
    var session = readJson(KEYS.session, null) || defaultUsers[ROLE];
    var nameEl = document.getElementById('dbUserName');
    var phoneEl = document.getElementById('dbUserPhone');
    if (nameEl) nameEl.textContent = session.name || defaultUsers[ROLE].name;
    if (phoneEl) phoneEl.textContent = session.phone || defaultUsers[ROLE].phone;

    function toast(msg) {
        var el = document.getElementById('dbToast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'dbToast';
            el.className = 'gn-db-toast';
            document.body.appendChild(el);
        }
        el.textContent = msg;
        el.classList.add('is-show');
        clearTimeout(window._dbToastTimer);
        window._dbToastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2200);
    }

    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function statusBadge(st) {
        return '<span class="gn-status gn-status-' + esc(st) + '">' + esc(st.charAt(0).toUpperCase() + st.slice(1)) + '</span>';
    }
    function catLabel(key) {
        return (CATS[key] && CATS[key].label) ? CATS[key].label : key;
    }

    var propertyPage = 1;

    function getCurrentAgent() {
        var agents = readJson(KEYS.agents, []);
        return agents.find(function (a) { return a.phone === (session.phone || '9800000002'); }) || agents[0] || { perms: { addCustomer: true, addProperty: true, approveProperty: false, manageInquiries: true } };
    }

    var navBtns = document.querySelectorAll('.gn-db-nav-btn');
    var panels = document.querySelectorAll('.gn-db-panel');
    var baseDashPath = '/' + ROLE + '-dashboard/';
    function tabUrl(tabId) {
        return tabId === 'overview' ? baseDashPath : (baseDashPath + tabId + '/');
    }
    function tabFromPath(pathname) {
        if (pathname.indexOf(baseDashPath) !== 0) return null;
        var rest = pathname.slice(baseDashPath.length).replace(/\/+$/, '');
        if (!rest) return 'overview';
        var part = rest.split('/')[0];
        return document.getElementById('panel-' + part) ? part : 'overview';
    }
    function openTab(tabId, skipPush) {
        if (!document.getElementById('panel-' + tabId)) tabId = 'overview';
        navBtns.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-tab') === tabId); });
        panels.forEach(function (p) { p.classList.toggle('is-active', p.id === 'panel-' + tabId); });
        document.body.setAttribute('data-active-tab', tabId);
        document.getElementById('dbSidebar').classList.remove('is-open');
        if (!skipPush && window.history && window.history.pushState) {
            var nextUrl = tabUrl(tabId);
            if (window.location.pathname !== nextUrl) {
                window.history.pushState({ tab: tabId }, '', nextUrl);
            }
        }
    }
    navBtns.forEach(function (b) {
        b.addEventListener('click', function () { openTab(b.getAttribute('data-tab'), false); });
    });
    window.addEventListener('popstate', function () {
        var nextTab = tabFromPath(window.location.pathname) || document.body.getAttribute('data-active-tab') || 'overview';
        openTab(nextTab, true);
    });
    var initialTab = tabFromPath(window.location.pathname) || document.body.getAttribute('data-active-tab') || 'overview';
    openTab(initialTab, true);
    document.getElementById('dbBurger').addEventListener('click', function () {
        document.getElementById('dbSidebar').classList.add('is-open');
    });
    document.getElementById('dbSideClose').addEventListener('click', function () {
        document.getElementById('dbSidebar').classList.remove('is-open');
    });
    document.getElementById('dbLogoutBtn').addEventListener('click', function () {
        try { localStorage.removeItem(KEYS.session); } catch (e) {}
        window.location.href = '/login/';
    });

    function fillSubtypes(catKey, selectEl) {
        if (!selectEl) return;
        var items = (CATS[catKey] && CATS[catKey].items) ? CATS[catKey].items : [];
        selectEl.innerHTML = items.map(function (it) {
            return '<option value="' + esc(it.val) + '">' + esc(it.label) + '</option>';
        }).join('') || '<option value="general">General</option>';
    }

    function openModal(id) { var m = document.getElementById(id); if (m) m.classList.remove('is-hidden'); }
    function closeModal(id) { var m = document.getElementById(id); if (m) m.classList.add('is-hidden'); }
    document.querySelectorAll('[data-close-modal]').forEach(function (b) {
        b.addEventListener('click', function () { closeModal(b.getAttribute('data-close-modal')); });
    });
    document.querySelectorAll('.gn-db-modal-backdrop').forEach(function (bg) {
        bg.addEventListener('click', function (e) { if (e.target === bg) bg.classList.add('is-hidden'); });
    });
    document.querySelectorAll('[data-open-modal]').forEach(function (b) {
        b.addEventListener('click', function () {
            var mId = b.getAttribute('data-open-modal');
            if (mId === 'modalAddProperty') {
                fillSubtypes(document.getElementById('propMainCat').value, document.getElementById('propSubType'));
            }
            openModal(mId);
        });
    });
    var propCatSel = document.getElementById('propMainCat');
    if (propCatSel) {
        propCatSel.addEventListener('change', function () {
            fillSubtypes(propCatSel.value, document.getElementById('propSubType'));
        });
    }

    function renderAll() {
        var props = readJson(KEYS.props, []);
        var agents = readJson(KEYS.agents, []);
        var customers = readJson(KEYS.customers, []);
        var inquiries = readJson(KEYS.inquiries, []);
        var favs = readJson(KEYS.favs, []);
        var savedList = readJson(KEYS.saved, []);
        var curAgent = getCurrentAgent();

        var visibleProps = ROLE === 'admin' ? props : (ROLE === 'agent' ? props.filter(function (p) { return p.ownerRole === 'agent' || p.ownerName === curAgent.name; }) : props.filter(function (p) { return p.ownerRole === 'user'; }));
        var visibleCustomers = ROLE === 'admin' ? customers : customers.filter(function (c) { return c.addedBy === curAgent.name; });
        var visibleInq = ROLE === 'admin' ? inquiries : (ROLE === 'agent' ? inquiries.filter(function (i) { return i.assignedTo === curAgent.name; }) : inquiries.filter(function (i) { return i.phone === (session.phone || '9800000003'); }));

        if (ROLE === 'agent') {
            var addCustBtn = document.getElementById('btnAddCustomer');
            var addPropBtn = document.getElementById('btnAddProperty');
            var permNotice = document.getElementById('agentPermNotice');
            if (addCustBtn) addCustBtn.disabled = !curAgent.perms.addCustomer;
            if (addPropBtn) addPropBtn.disabled = !curAgent.perms.addProperty;
            if (permNotice) {
                permNotice.textContent = 'Access: ' +
                    (curAgent.perms.addCustomer ? 'Customers ✓  ' : 'Customers ✕  ') +
                    (curAgent.perms.addProperty ? 'Listings ✓  ' : 'Listings ✕  ') +
                    (curAgent.perms.approveProperty ? 'Approve ✓  ' : 'Approve ✕  ') +
                    (curAgent.perms.manageInquiries ? 'Inquiries ✓' : 'Inquiries ✕');
            }
        }

        function setTxt(id, val) { var el = document.getElementById(id); if (el) el.textContent = val; }
        setTxt('kpiProps', visibleProps.length);
        setTxt('kpiPending', props.filter(function (p) { return p.status === 'pending'; }).length);
        setTxt('kpiAgents', agents.length);
        setTxt('kpiCustomers', visibleCustomers.length);
        setTxt('kpiInquiries', visibleInq.length);
        setTxt('kpiFavs', favs.length);
        setTxt('navCountProps', visibleProps.length);
        setTxt('navCountAgents', agents.length);
        setTxt('navCountCustomers', visibleCustomers.length);
        setTxt('navCountInquiries', visibleInq.length);
        setTxt('navCountFavs', favs.length);
        setTxt('propCountTotal', visibleProps.length);
        setTxt('propCountDraft', visibleProps.filter(function (p) { return p.status === 'draft'; }).length);
        setTxt('propCountPending', visibleProps.filter(function (p) { return p.status === 'pending'; }).length);
        setTxt('propCountPublished', visibleProps.filter(function (p) { return p.status === 'approved'; }).length);

        var propFilter = (document.getElementById('searchProps') ? document.getElementById('searchProps').value : '').toLowerCase();
        var propCategory = document.getElementById('filterPropCategory') ? document.getElementById('filterPropCategory').value : '';
        var propStatus = document.getElementById('filterPropStatus') ? document.getElementById('filterPropStatus').value : '';
        var filteredProps = visibleProps.filter(function (p) {
            var matchesText = !propFilter || (p.title + ' ' + p.location + ' ' + p.id).toLowerCase().indexOf(propFilter) !== -1;
            return matchesText && (!propCategory || p.mainCategory === propCategory) && (!propStatus || p.status === propStatus);
        });
        var propBody = document.getElementById('tblPropsBody');
        if (propBody) {
            var pageSize = Number((document.getElementById('propPageSize') || {}).value) || 10;
            var pageCount = Math.max(1, Math.ceil(filteredProps.length / pageSize));
            propertyPage = Math.min(propertyPage, pageCount);
            var pageStart = (propertyPage - 1) * pageSize;
            var pageItems = filteredProps.slice(pageStart, pageStart + pageSize);
            var pageNumber = document.getElementById('propPageNumber');
            var pageTotal = document.getElementById('propPageTotal');
            var resultsCount = document.getElementById('propResultsCount');
            if (pageNumber) {
                pageNumber.max = pageCount;
                pageNumber.value = propertyPage;
            }
            if (pageTotal) pageTotal.textContent = 'of ' + pageCount;
            if (resultsCount) resultsCount.textContent = filteredProps.length ? 'Showing ' + (pageStart + 1) + '–' + Math.min(pageStart + pageSize, filteredProps.length) + ' of ' + filteredProps.length + ' properties' : 'Showing 0 properties';
            var previousPage = document.getElementById('propPrevPage');
            var nextPage = document.getElementById('propNextPage');
            if (previousPage) previousPage.disabled = propertyPage <= 1;
            if (nextPage) nextPage.disabled = propertyPage >= pageCount;
            propBody.innerHTML = pageItems.length ? pageItems.map(function (p) {
                var actions = '';
                actions += '<a class="gn-db-btn gn-db-btn-sm gn-db-btn-outline" href="/edit-property/' + encodeURIComponent(p.id) + '/?role=' + encodeURIComponent(ROLE) + '">Edit</a> ';
                if (p.status === 'draft') {
                    actions += '<button type="button" class="gn-db-btn gn-db-btn-sm" data-act="publish-prop" data-id="' + esc(p.id) + '">Publish</button> ';
                }
                if (ROLE === 'admin' || (ROLE === 'agent' && curAgent.perms.approveProperty)) {
                    if (p.status !== 'approved') {
                        actions += '<button type="button" class="gn-db-btn gn-db-btn-sm" data-act="approve-prop" data-id="' + esc(p.id) + '">Approve</button> ';
                    }
                }
                actions += '<button type="button" class="gn-db-btn gn-db-btn-sm gn-db-btn-danger" data-act="del-prop" data-id="' + esc(p.id) + '">Delete</button>';
                return '<tr>' +
                    '<td><div class="gn-db-prop-cell"><img src="' + esc(p.img || '/static/img/service-1.jpg') + '" alt=""><div><strong>' + esc(p.title) + '</strong><small>' + esc(p.id) + ' · ' + esc(p.location) + '</small></div></div></td>' +
                    '<td>' + esc(catLabel(p.mainCategory)) + '</td>' +
                    '<td><strong>' + esc(p.price) + '</strong><br><small style="color:#64748b">' + (p.intent === 'rent' ? 'Rent' : 'Sale') + '</small></td>' +
                    '<td>' + esc(p.ownerName || 'User') + '</td>' +
                    '<td>' + statusBadge(p.status) + '</td>' +
                    '<td style="white-space:nowrap">' + actions + '</td>' +
                    '</tr>';
            }).join('') : '<tr><td colspan="6" class="gn-db-empty">No properties.</td></tr>';
        }

        var agentBody = document.getElementById('tblAgentsBody');
        if (agentBody) {
            agentBody.innerHTML = agents.map(function (a) {
                function chk(k, label) {
                    return '<label class="gn-perm-toggle"><input type="checkbox" data-act="toggle-perm" data-id="' + esc(a.id) + '" data-perm="' + k + '"' + (a.perms[k] ? ' checked' : '') + '> ' + label + '</label>';
                }
                return '<tr>' +
                    '<td><strong>' + esc(a.name) + '</strong><br><small style="color:#64748b">' + esc(a.phone) + '</small></td>' +
                    '<td>' + esc(a.area || '-') + '</td>' +
                    '<td><div class="gn-perm-grid">' +
                        chk('addCustomer', 'Customers') +
                        chk('addProperty', 'Listings') +
                        chk('approveProperty', 'Approve') +
                        chk('manageInquiries', 'Inquiries') +
                    '</div></td>' +
                    '<td>' + statusBadge(a.status) + '</td>' +
                    '</tr>';
            }).join('');
        }

        var custFilter = (document.getElementById('searchCustomers') ? document.getElementById('searchCustomers').value : '').toLowerCase();
        var filteredCust = visibleCustomers.filter(function (c) {
            return !custFilter || (c.name + ' ' + c.phone + ' ' + c.interest).toLowerCase().indexOf(custFilter) !== -1;
        });
        var custBody = document.getElementById('tblCustomersBody');
        if (custBody) {
            custBody.innerHTML = filteredCust.length ? filteredCust.map(function (c) {
                return '<tr>' +
                    '<td><strong>' + esc(c.name) + '</strong><br><small style="color:#64748b">' + esc(c.id) + '</small></td>' +
                    '<td>' + esc(c.phone) + (c.email ? '<br><small style="color:#64748b">' + esc(c.email) + '</small>' : '') + '</td>' +
                    '<td>' + esc(c.interest) + '</td>' +
                    '<td>' + esc(c.budget || '-') + '</td>' +
                    '<td>' + esc(c.addedBy || 'Admin') + '</td>' +
                    '<td><button type="button" class="gn-db-btn gn-db-btn-sm gn-db-btn-danger" data-act="del-cust" data-id="' + esc(c.id) + '">Remove</button></td>' +
                    '</tr>';
            }).join('') : '<tr><td colspan="6" class="gn-db-empty">No customers.</td></tr>';
        }

        var inqBody = document.getElementById('tblInquiriesBody');
        if (inqBody) {
            inqBody.innerHTML = visibleInq.length ? visibleInq.map(function (i) {
                var ctrl = ROLE === 'user'
                    ? statusBadge(i.status)
                    : '<select class="gn-db-search" style="min-width:110px;height:26px;font-size:11px" data-act="inq-status" data-id="' + esc(i.id) + '">' +
                        ['new', 'scheduled', 'completed', 'rejected'].map(function (st) {
                            return '<option value="' + st + '"' + (i.status === st ? ' selected' : '') + '>' + st.charAt(0).toUpperCase() + st.slice(1) + '</option>';
                        }).join('') +
                      '</select>';
                return '<tr>' +
                    '<td><strong>' + esc(i.property) + '</strong><br><small style="color:#64748b">' + esc(i.type) + ' · ' + esc(i.date) + '</small></td>' +
                    '<td>' + esc(i.customer) + '<br><small style="color:#64748b">' + esc(i.phone) + '</small></td>' +
                    '<td>' + esc(i.assignedTo || 'Unassigned') + '</td>' +
                    '<td>' + ctrl + '</td>' +
                    '</tr>';
            }).join('') : '<tr><td colspan="4" class="gn-db-empty">No inquiries.</td></tr>';
        }

        var favGrid = document.getElementById('dbFavGrid');
        if (favGrid) {
            favGrid.innerHTML = favs.length ? favs.map(function (f, idx) {
                return '<div class="gn-db-fav-card">' +
                    '<img src="' + esc(f.img || '/static/img/service-1.jpg') + '" alt="' + esc(f.title) + '">' +
                    '<div class="gn-db-fav-card-body">' +
                        '<strong>' + esc(f.title) + '</strong>' +
                        (f.price ? '<span class="price">' + esc(f.price) + '</span>' : '') +
                        (f.loc ? '<small>' + esc(f.loc) + '</small>' : '') +
                        '<div class="gn-db-fav-card-foot">' +
                            '<a href="' + esc(f.url || '/property/') + '" class="gn-db-btn gn-db-btn-sm" style="flex:1;justify-content:center">View</a>' +
                            '<button type="button" class="gn-db-btn gn-db-btn-sm gn-db-btn-danger" data-act="rm-fav" data-idx="' + idx + '">Remove</button>' +
                        '</div>' +
                    '</div></div>';
            }).join('') : '<div class="gn-db-empty" style="grid-column:1/-1">No favorites yet.</div>';
        }

        var savedBody = document.getElementById('tblSavedSearchesBody');
        if (savedBody) {
            savedBody.innerHTML = savedList.length ? savedList.map(function (s, idx) {
                return '<tr><td><strong>' + esc(s.name || 'Saved Filter') + '</strong></td>' +
                    '<td style="white-space:nowrap"><a href="/portfolio/" class="gn-db-btn gn-db-btn-sm">Open</a> ' +
                    '<button type="button" class="gn-db-btn gn-db-btn-sm gn-db-btn-danger" data-act="del-saved" data-idx="' + idx + '">Remove</button></td></tr>';
            }).join('') : '<tr><td colspan="2" class="gn-db-empty">No saved searches.</td></tr>';
        }
    }

    document.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-act]');
        if (!btn) return;
        var act = btn.getAttribute('data-act');
        var id = btn.getAttribute('data-id');

        if (act === 'approve-prop' || act === 'publish-prop') {
            var props = readJson(KEYS.props, []);
            props.forEach(function (p) {
                if (p.id === id) p.status = act === 'publish-prop' && ROLE !== 'admin' ? 'pending' : 'approved';
            });
            writeJson(KEYS.props, props);
            renderAll();
            toast(act === 'publish-prop' ? 'Listing published.' : 'Approved.');
        } else if (act === 'del-prop') {
            writeJson(KEYS.props, readJson(KEYS.props, []).filter(function (p) { return p.id !== id; }));
            renderAll();
            toast('Deleted.');
        } else if (act === 'del-cust') {
            writeJson(KEYS.customers, readJson(KEYS.customers, []).filter(function (c) { return c.id !== id; }));
            renderAll();
            toast('Removed.');
        } else if (act === 'rm-fav') {
            var idx = Number(btn.getAttribute('data-idx'));
            var favs = readJson(KEYS.favs, []);
            favs.splice(idx, 1);
            writeJson(KEYS.favs, favs);
            renderAll();
            toast('Removed.');
        } else if (act === 'del-saved') {
            var sIdx = Number(btn.getAttribute('data-idx'));
            var saved = readJson(KEYS.saved, []);
            saved.splice(sIdx, 1);
            writeJson(KEYS.saved, saved);
            renderAll();
            toast('Removed.');
        }
    });

    document.addEventListener('change', function (e) {
        var el = e.target;
        var act = el.getAttribute('data-act');
        if (act === 'toggle-perm') {
            var id = el.getAttribute('data-id');
            var perm = el.getAttribute('data-perm');
            var agents = readJson(KEYS.agents, []);
            agents.forEach(function (a) { if (a.id === id) a.perms[perm] = el.checked; });
            writeJson(KEYS.agents, agents);
            renderAll();
            toast('Updated.');
        } else if (act === 'inq-status') {
            var inqId = el.getAttribute('data-id');
            var inqs = readJson(KEYS.inquiries, []);
            inqs.forEach(function (i) { if (i.id === inqId) i.status = el.value; });
            writeJson(KEYS.inquiries, inqs);
            renderAll();
            toast('Updated.');
        }
    });

    var sp = document.getElementById('searchProps');
    if (sp) sp.addEventListener('input', function () { propertyPage = 1; renderAll(); });
    ['filterPropCategory', 'filterPropStatus', 'propPageSize'].forEach(function (id) {
        var control = document.getElementById(id);
        if (control) control.addEventListener('change', function () { propertyPage = 1; renderAll(); });
    });
    document.getElementById('propPrevPage').addEventListener('click', function () {
        propertyPage = Math.max(1, propertyPage - 1);
        renderAll();
    });
    document.getElementById('propNextPage').addEventListener('click', function () {
        propertyPage += 1;
        renderAll();
    });
    document.getElementById('propGoPage').addEventListener('click', function () {
        propertyPage = Math.max(1, Number(document.getElementById('propPageNumber').value) || 1);
        renderAll();
    });
    document.getElementById('propPageNumber').addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            propertyPage = Math.max(1, Number(this.value) || 1);
            renderAll();
        }
    });
    var sc = document.getElementById('searchCustomers');
    if (sc) sc.addEventListener('input', renderAll);

    var fProp = document.getElementById('formAddProperty');
    if (fProp) {
        fProp.addEventListener('submit', function (e) {
            e.preventDefault();
            var props = readJson(KEYS.props, []);
            var curAgent = getCurrentAgent();
            var newProp = {
                id: 'GN-' + Math.floor(4100 + Math.random() * 5800),
                title: document.getElementById('propTitle').value.trim(),
                intent: document.getElementById('propIntent').value,
                mainCategory: document.getElementById('propMainCat').value,
                category: document.getElementById('propSubType').value,
                price: document.getElementById('propPrice').value.trim(),
                location: document.getElementById('propLocation').value.trim(),
                facing: document.getElementById('propFacing').value,
                area: document.getElementById('propArea').value.trim(),
                status: (ROLE === 'admin' || (ROLE === 'agent' && curAgent.perms.approveProperty)) ? 'approved' : 'pending',
                ownerRole: ROLE,
                ownerName: session.name || defaultUsers[ROLE].name,
                img: '/static/img/service-' + (Math.floor(Math.random() * 6) + 1) + '.jpg'
            };
            if (!newProp.title || !newProp.price || !newProp.location) {
                toast('Fill title, price, and location.');
                return;
            }
            props.unshift(newProp);
            writeJson(KEYS.props, props);
            fProp.reset();
            closeModal('modalAddProperty');
            renderAll();
            toast('Saved.');
        });
    }

    var fCust = document.getElementById('formAddCustomer');
    if (fCust) {
        fCust.addEventListener('submit', function (e) {
            e.preventDefault();
            var custs = readJson(KEYS.customers, []);
            var newCust = {
                id: 'CU-' + Math.floor(300 + Math.random() * 699),
                name: document.getElementById('custName').value.trim(),
                phone: document.getElementById('custPhone').value.trim(),
                email: document.getElementById('custEmail').value.trim(),
                interest: document.getElementById('custInterest').value.trim(),
                budget: document.getElementById('custBudget').value.trim(),
                addedBy: session.name || defaultUsers[ROLE].name,
                status: 'active'
            };
            if (!newCust.name || !newCust.phone) {
                toast('Fill name and phone.');
                return;
            }
            custs.unshift(newCust);
            writeJson(KEYS.customers, custs);
            fCust.reset();
            closeModal('modalAddCustomer');
            renderAll();
            toast('Added.');
        });
    }

    var fAgent = document.getElementById('formAddAgent');
    if (fAgent) {
        fAgent.addEventListener('submit', function (e) {
            e.preventDefault();
            var agents = readJson(KEYS.agents, []);
            var newAgent = {
                id: 'AG-' + Math.floor(200 + Math.random() * 799),
                name: document.getElementById('agName').value.trim(),
                phone: document.getElementById('agPhone').value.trim(),
                email: document.getElementById('agEmail').value.trim(),
                area: document.getElementById('agArea').value.trim(),
                status: 'active',
                perms: {
                    addCustomer: document.getElementById('agPermCust').checked,
                    addProperty: document.getElementById('agPermProp').checked,
                    approveProperty: document.getElementById('agPermApprove').checked,
                    manageInquiries: document.getElementById('agPermInq').checked
                }
            };
            if (!newAgent.name || !newAgent.phone) {
                toast('Fill name and phone.');
                return;
            }
            agents.unshift(newAgent);
            writeJson(KEYS.agents, agents);
            fAgent.reset();
            closeModal('modalAddAgent');
            renderAll();
            toast('Added.');
        });
    }

    renderAll();
})();
