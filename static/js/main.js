(function ($) {
    "use strict";
    
    // Initiate the wowjs (instant on mobile to prevent scroll lag/glitch)
    new WOW({ offset: 20, mobile: false }).init();
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 200) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });
    
    
    // Sticky Navbar & Scroll Progress Line
    $(window).scroll(function () {
        var scrollTop = $(this).scrollTop();
        var docHeight = $(document).height() - $(this).height();
        var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        $('#scrollProgressFill').css('width', pct + '%');

        var $navBar = $('.nav-bar');
        var $heroSearch = $('.hero-property-search');
        var $lwBar = $('.lw-header-bar');
        if ($(this).scrollTop() > $('.top-bar').outerHeight()) {
            $navBar.addClass('nav-sticky');
            var navH = $navBar.outerHeight();
            $('.carousel, .page-header').css("margin-top", navH + "px");

            if ($lwBar.length) {
                var barH = $lwBar.outerHeight();
                $lwBar.addClass('is-sticky').css('top', navH + 'px');
                $('#lwSplitGrid').css('padding-top', (navH + barH) + 'px');
                $('#lwActiveChips').css('top', (navH + barH) + 'px');
                $('.lw-filter-sidebar, .lw-map-pane').css({ top: (navH + barH) + 'px', maxHeight: 'calc(100vh - ' + (navH + barH) + 'px)' });
            }

            if ($heroSearch.length) {
                var navBottom = $navBar.find('.navbar')[0].getBoundingClientRect().bottom;
                var heroSearchBottom = $heroSearch[0].getBoundingClientRect().bottom;
                if (heroSearchBottom <= navBottom + 20) {
                    $navBar.addClass('show-sticky-search');
                } else {
                    $navBar.removeClass('show-sticky-search search-open');
                    $('.navbar-sticky-search-btn').attr('aria-expanded', 'false');
                    $('#navbarSearchDrawer').attr('aria-hidden', 'true');
                }
            } else {
                $navBar.addClass('show-sticky-search');
            }
        } else {
            $navBar.removeClass('nav-sticky show-sticky-search search-open');
            $('.navbar-sticky-search-btn').attr('aria-expanded', 'false');
            $('#navbarSearchDrawer').attr('aria-hidden', 'true');
            $('.carousel, .page-header').css("margin-top", "0");
            if ($lwBar.length) {
                $lwBar.removeClass('is-sticky').css('top', '');
                $('#lwSplitGrid').css('padding-top', '');
                $('#lwActiveChips').css('top', '');
                $('.lw-filter-sidebar, .lw-map-pane').css({ top: '', maxHeight: '' });
            }
        }
    });
    
    
    // Mobile dropdown support (desktop uses smooth CSS hover)
    $(document).ready(function () {
        $('.navbar .dropdown').off('mouseover').off('mouseout');
    });
    
    
    // jQuery counterUp
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });
    
    
    // Modal Video
    $(document).ready(function () {
        var $videoSrc;
        $('.btn-play').click(function () {
            $videoSrc = $(this).data("src");
        });


        $('#videoModal').on('shown.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
        })

        $('#videoModal').on('hide.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc);
        })
    });


    // Testimonial Slider
    $('.testimonial-slider').slick({
        infinite: true,
        autoplay: true,
        arrows: false,
        dots: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        asNavFor: '.testimonial-slider-nav'
    });
    $('.testimonial-slider-nav').slick({
        arrows: false,
        dots: false,
        focusOnSelect: true,
        centerMode: true,
        centerPadding: '22px',
        slidesToShow: 3,
        asNavFor: '.testimonial-slider'
    });
    $('.testimonial .slider-nav').css({"position": "relative", "height": "160px"});
    
    
    // Blogs carousel
    $(".related-slider").owlCarousel({
        autoplay: true,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="fa fa-angle-left" aria-hidden="true"></i>',
            '<i class="fa fa-angle-right" aria-hidden="true"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            }
        }
    });
    
    
    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });

    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('filter-active');
        $(this).addClass('filter-active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });

    // Sliding navbar corner-bracket indicator
    $(document).ready(function () {
        var $nav = $('.nav-bar .navbar-nav');
        if (!$nav.length) return;

        var $active = $nav.find('.nav-link.active').first();
        var $indicator = $('<span class="nav-indicator" aria-hidden="true"></span>').appendTo($nav);
        $nav.addClass('has-nav-indicator');

        function moveIndicator($target, animate) {
            if (!$target || !$target.length || !$target.is(':visible')) {
                $indicator.css('opacity', 0);
                return;
            }
            var navRect = $nav[0].getBoundingClientRect();
            var targetRect = $target[0].getBoundingClientRect();
            var x = targetRect.left - navRect.left;
            var y = targetRect.top - navRect.top;

            if (!animate) {
                $indicator.css('transition', 'none');
            }
            $indicator.css({
                transform: 'translate3d(' + x + 'px, ' + y + 'px, 0)',
                width: targetRect.width + 'px',
                height: targetRect.height + 'px',
                opacity: 1
            });
            if (!animate) {
                $indicator[0].offsetHeight;
                $indicator.css('transition', '');
            }
        }

        moveIndicator($active, false);

        $nav.on('mouseenter', '.nav-link', function () {
            moveIndicator($(this), true);
        });
        $nav.on('mouseleave', function () {
            moveIndicator($active, true);
        });
        $(window).on('resize', function () {
            moveIndicator($active, false);
        });
        $('#navbarCollapse').on('shown.bs.collapse hidden.bs.collapse', function () {
            moveIndicator($active, false);
        });

        // Sticky navbar property search drawer
        var $navBar = $('.nav-bar');
        var $searchBtn = $('.navbar-sticky-search-btn');
        var $searchDrawer = $('#navbarSearchDrawer');

        $searchBtn.on('click', function (e) {
            e.stopPropagation();
            var opening = !$navBar.hasClass('search-open');
            $navBar.toggleClass('search-open', opening);
            $searchBtn.attr('aria-expanded', opening ? 'true' : 'false');
            $searchDrawer.attr('aria-hidden', opening ? 'false' : 'true');
        });

        $(document).on('click', function (e) {
            if ($navBar.hasClass('search-open') && !$(e.target).closest('.nav-bar, .select2-container, .select2-dropdown').length) {
                $navBar.removeClass('search-open');
                $searchBtn.attr('aria-expanded', 'false');
                $searchDrawer.attr('aria-hidden', 'true');
            }
        });

        $(document).on('keydown', function (e) {
            if (e.key === 'Escape' && $navBar.hasClass('search-open')) {
                $navBar.removeClass('search-open');
                $searchBtn.attr('aria-expanded', 'false').trigger('focus');
                $searchDrawer.attr('aria-hidden', 'true');
            }
        });

        // Select2 for Location (searchable) & Maximum Budget (searchable + custom number typing)
        if ($.fn.select2) {
            $('.js-location-select').each(function () {
                var $el = $(this);
                var $parent = $el.closest('.hero-search-field');
                $el.select2({
                    width: '100%',
                    dropdownAutoWidth: false,
                    dropdownParent: $parent.length ? $parent : $(document.body),
                    placeholder: 'Select Location',
                    allowClear: true,
                    dropdownCssClass: 'hero-select2-dropdown'
                });
            });

            $('.js-budget-select').each(function () {
                var $el = $(this);
                var $parent = $el.closest('.hero-search-field');
                $el.select2({
                    width: '100%',
                    dropdownAutoWidth: false,
                    dropdownParent: $parent.length ? $parent : $(document.body),
                    placeholder: 'Select or Type Budget',
                    allowClear: true,
                    tags: true,
                    dropdownCssClass: 'hero-select2-dropdown',
                    createTag: function (params) {
                        var term = $.trim(params.term);
                        if (term === '') {
                            return null;
                        }
                        return {
                            id: term,
                            text: term,
                            newTag: true
                        };
                    }
                });
            });
        }

        // Ghar Niwas AI Full-Screen Top-Slide Modal + Voice Support
        var $aiOverlay = $('#aiModalOverlay');
        var $aiSheet = $('#aiModalSheet');
        var $aiMessages = $('#aiMessages');
        var $aiPromptInput = $('#aiPromptInput');
        var aiCity = 'Kathmandu';
        var AI_RECENT_KEY = 'gn_ai_recent_v1';

        function getRecentChats() {
            try { return JSON.parse(localStorage.getItem(AI_RECENT_KEY) || '[]'); }
            catch (e) { return []; }
        }
        function renderRecentChats() {
            var list = getRecentChats();
            var $wrap = $('#aiRecentList').empty();
            if (!list.length) {
                $wrap.append('<small style="color:#8a94a6;font-size:11.5px;">No recent chats yet.</small>');
                return;
            }
            list.forEach(function (item, idx) {
                var $row = $('<div class="ai-recent-item"></div>');
                $('<button type="button"></button>').text(item).on('click', function () {
                    $aiPromptInput.val(item);
                    $('#aiChatForm').trigger('submit');
                }).appendTo($row);
                $('<button type="button" class="ai-recent-del" aria-label="Delete">&times;</button>').on('click', function () {
                    var next = getRecentChats();
                    next.splice(idx, 1);
                    localStorage.setItem(AI_RECENT_KEY, JSON.stringify(next));
                    renderRecentChats();
                }).appendTo($row);
                $wrap.append($row);
            });
        }
        function saveRecentChat(q) {
            var list = getRecentChats().filter(function (x) { return x !== q; });
            list.unshift(q);
            if (list.length > 10) list = list.slice(0, 10);
            localStorage.setItem(AI_RECENT_KEY, JSON.stringify(list));
            renderRecentChats();
        }
        function resetAiMessages() {
            $aiMessages.empty();
            var $welcome = $('<div class="ai-msg ai-msg-bot"></div>').html(
                'Want the full picture on properties in <strong>' + aiCity + '</strong>? Pick a quick action below or tell me your budget, BHK, or locality.'
            );
            var $sugs = $('<div class="ai-suggestions"></div>');
            [
                'Find my perfect property match',
                'Get notified on new homes & price drops',
                'Request to post my property',
                'Compare properties side by side',
                'Ask about Lalpurja, loans & areas',
                '3 BHK in ' + aiCity,
                'Rent under 60k',
                'Plots near Ring Road'
            ].forEach(function (txt) {
                $('<button type="button" class="ai-suggest-chip"></button>').text(txt).on('click', function () {
                    $aiPromptInput.val(txt);
                    $('#aiChatForm').trigger('submit');
                }).appendTo($sugs);
            });
            $welcome.append($sugs).appendTo($aiMessages);
        }
        var AI_TYPE_META = {
            house: { label: 'House', icon: 'fas fa-home' },
            apartment: { label: 'Apartment', icon: 'fas fa-building' },
            land: { label: 'Land', icon: 'fas fa-map-marked-alt' },
            office: { label: 'Office', icon: 'fas fa-briefcase' },
            commercial: { label: 'Commercial', icon: 'fas fa-city' },
            shop: { label: 'Shop', icon: 'fas fa-store' }
        };
        var AI_FALLBACK_LISTINGS = [
            { title: 'Budhanilkantha Luxury Bungalow', price: 'Rs. 2.95 Cr', priceNum: 29500000, unit: 'For Sale', meta: '5 BHK Independent House in Budhanilkantha, Kathmandu', img: '/static/img/portfolio-1.jpg', href: '/property/', intent: 'sale', category: 'house', location: 'kathmandu', ago: '2 days ago' },
            { title: 'Jhamsikhel Sky Apartment', price: 'Rs. 58,000', priceNum: 58000, unit: '/ Per Month', meta: '3 BHK Furnished Flat for Rent in Jhamsikhel, Lalitpur', img: '/static/img/portfolio-2.jpg', href: '/property/', intent: 'rent', category: 'apartment', location: 'lalitpur', ago: '3 days ago' },
            { title: 'Bhaisepati Prime Residential Plot', price: 'Rs. 45 Lakh', priceNum: 4500000, unit: '/ Per Aana', meta: 'South-Facing Residential Land in Bhaisepati, Lalitpur', img: '/static/img/portfolio-3.jpg', href: '/property/', intent: 'sale', category: 'land', location: 'lalitpur', ago: '5 hours ago' },
            { title: 'Durbar Marg Corporate Floor', price: 'Rs. 1.10 Lakh', priceNum: 110000, unit: '/ Per Month', meta: '6-Room Office Space for Rent in Durbar Marg, Kathmandu', img: '/static/img/portfolio-4.jpg', href: '/property/', intent: 'rent', category: 'office', location: 'kathmandu', ago: 'Today' },
            { title: 'New Baneshwor Commercial Complex', price: 'Rs. 7.20 Cr', priceNum: 72000000, unit: 'For Sale', meta: '5-Storey Commercial Building in Baneshwor, Kathmandu', img: '/static/img/portfolio-5.jpg', href: '/property/', intent: 'sale', category: 'commercial', location: 'kathmandu', ago: '4 days ago' },
            { title: 'Lakeside Double-Shutter Retail Space', price: 'Rs. 38,000', priceNum: 38000, unit: '/ Per Month', meta: 'Ground Floor Shop for Rent in Lakeside, Pokhara', img: '/static/img/portfolio-6.jpg', href: '/property/', intent: 'rent', category: 'shop', location: 'pokhara', ago: '1 day ago' }
        ];
        function collectAiListings() {
            var $cards = $('#listingsWorkspace .lw-card:not(.lw-skeleton-card)');
            if (!$cards.length) return AI_FALLBACK_LISTINGS.slice();
            var items = [];
            $cards.each(function () {
                var $c = $(this);
                var intentRaw = String($c.data('intent') || 'sale').toLowerCase();
                var intent = intentRaw.indexOf('rent') !== -1 ? 'rent' : 'sale';
                var cat = String($c.data('category') || 'house').toLowerCase();
                var metaText = $.trim($c.find('.lw-card-sub').clone().find('button').remove().end().text());
                items.push({
                    title: $.trim($c.find('.lw-card-title-row h2').text()),
                    price: $.trim($c.find('.lw-card-price strong').text()),
                    priceNum: parseFloat($c.data('price')) || 0,
                    unit: $.trim($c.find('.lw-card-price span').text()) || (intent === 'rent' ? '/ Per Month' : 'For Sale'),
                    meta: metaText,
                    img: $c.find('.lw-card-media img').attr('src') || '/static/img/portfolio-1.jpg',
                    href: $c.find('.property-detail-link').attr('href') || '/portfolio/',
                    intent: intent,
                    category: cat,
                    location: String($c.data('location') || '').toLowerCase(),
                    ago: $.trim($c.find('.property-meta').text())
                });
            });
            return items;
        }
        function buildAiResultsWidget(items, query) {
            var state = { search: '', intent: 'all', type: 'all', location: 'all', sort: 'relevance' };
            var $wrap = $('<div class="ai-results-wrap"></div>');
            var $toolbar = $('<div class="ai-results-toolbar"></div>').appendTo($wrap);

            var $searchWrap = $('<div class="ai-res-search-wrap"><i class="fas fa-search"></i></div>').appendTo($toolbar);
            var $searchInput = $('<input type="search" class="ai-res-search" placeholder="Filter results...">').appendTo($searchWrap);

            var $intents = $('<div class="ai-res-intents" role="group" aria-label="Filter by intent"></div>').appendTo($toolbar);
            [['all', 'All'], ['sale', 'Buy'], ['rent', 'Rent']].forEach(function (pair) {
                $('<button type="button" class="ai-res-intent"></button>')
                    .attr('data-intent', pair[0])
                    .toggleClass('is-active', pair[0] === 'all')
                    .text(pair[1])
                    .appendTo($intents);
            });

            var $typeSel = $('<select class="ai-res-select" aria-label="Filter by property type"></select>').appendTo($toolbar);
            $('<option value="all">All Types</option>').appendTo($typeSel);
            var seenCats = {};
            items.forEach(function (it) {
                if (it.category && !seenCats[it.category]) {
                    seenCats[it.category] = true;
                    var tm = AI_TYPE_META[it.category] || { label: it.category.charAt(0).toUpperCase() + it.category.slice(1) };
                    $('<option></option>').val(it.category).text(tm.label).appendTo($typeSel);
                }
            });

            var $locSel = $('<select class="ai-res-select" aria-label="Filter by location"></select>').appendTo($toolbar);
            $('<option value="all">All Locations</option>').appendTo($locSel);
            var seenLocs = {};
            items.forEach(function (it) {
                if (it.location && !seenLocs[it.location]) {
                    seenLocs[it.location] = true;
                    var locLabel = it.location.charAt(0).toUpperCase() + it.location.slice(1);
                    $('<option></option>').val(it.location).text(locLabel).appendTo($locSel);
                }
            });

            var $sortSel = $('<select class="ai-res-select" aria-label="Sort listings">' +
                '<option value="relevance">Sort: Relevance</option>' +
                '<option value="price-asc">Price: Low to High</option>' +
                '<option value="price-desc">Price: High to Low</option>' +
                '</select>').appendTo($toolbar);

            var $resetBtn = $('<button type="button" class="ai-res-reset">Reset</button>').appendTo($toolbar);
            var $count = $('<span class="ai-res-count"></span>').appendTo($toolbar);
            var $grid = $('<div class="ai-reply-cards"></div>').appendTo($wrap);

            function render() {
                var term = $.trim(state.search).toLowerCase();
                var filtered = items.filter(function (it) {
                    if (state.intent !== 'all' && it.intent !== state.intent) return false;
                    if (state.type !== 'all' && it.category !== state.type) return false;
                    if (state.location !== 'all' && it.location !== state.location) return false;
                    if (term) {
                        var hay = (it.title + ' ' + it.meta + ' ' + it.category + ' ' + it.location + ' ' + it.price).toLowerCase();
                        if (hay.indexOf(term) === -1) return false;
                    }
                    return true;
                });
                if (state.sort === 'price-asc') {
                    filtered.sort(function (a, b) { return (a.priceNum || 0) - (b.priceNum || 0); });
                } else if (state.sort === 'price-desc') {
                    filtered.sort(function (a, b) { return (b.priceNum || 0) - (a.priceNum || 0); });
                }
                $count.text(filtered.length + ' of ' + items.length + ' shown');
                $grid.empty();
                if (!filtered.length) {
                    $('<div class="ai-res-empty">No matching properties for the selected filters.</div>').appendTo($grid);
                    return;
                }
                filtered.forEach(function (it, idx) {
                    var tm = AI_TYPE_META[it.category] || { label: 'Property', icon: 'fas fa-home' };
                    var intentLabel = it.intent === 'rent' ? 'For Rent' : 'For Sale';
                    var $card = $('<a class="ai-reply-card" target="_blank" rel="noopener noreferrer"></a>')
                        .attr('href', it.href)
                        .css('animation-delay', Math.min(idx * 45, 220) + 'ms');

                    var $media = $('<div class="ai-reply-card-media"></div>')
                        .append($('<img>').attr('src', it.img).attr('alt', it.title))
                        .append($('<span class="ai-type-badge"></span>')
                            .append($('<i></i>').addClass(tm.icon))
                            .append(document.createTextNode(' ' + tm.label)))
                        .append($('<span class="ai-intent-pill"></span>').text(intentLabel));

                    var $body = $('<div class="ai-reply-card-body"></div>')
                        .append($('<div class="ai-reply-card-top"></div>')
                            .append($('<strong></strong>').text(it.title))
                            .append($('<span class="ai-reply-card-price"></span>').text(it.price)))
                        .append($('<div class="ai-reply-card-meta"></div>').text(it.meta))
                        .append($('<div class="ai-reply-card-foot"></div>')
                            .append($('<span></span>').text(it.ago || it.unit))
                            .append($('<span class="ai-reply-card-cta">View Details <i class="fas fa-arrow-right"></i></span>')));

                    $card.append($media).append($body).appendTo($grid);
                });
            }

            $searchInput.on('input', function () {
                state.search = $(this).val();
                render();
            });
            $intents.on('click', '.ai-res-intent', function () {
                state.intent = $(this).data('intent');
                $intents.find('.ai-res-intent').removeClass('is-active');
                $(this).addClass('is-active');
                render();
            });
            $typeSel.on('change', function () {
                state.type = $(this).val();
                render();
            });
            $locSel.on('change', function () {
                state.location = $(this).val();
                render();
            });
            $sortSel.on('change', function () {
                state.sort = $(this).val();
                render();
            });
            $resetBtn.on('click', function () {
                state = { search: '', intent: 'all', type: 'all', location: 'all', sort: 'relevance' };
                $searchInput.val('');
                $intents.find('.ai-res-intent').removeClass('is-active').filter('[data-intent="all"]').addClass('is-active');
                $typeSel.val('all');
                $locSel.val('all');
                $sortSel.val('relevance');
                render();
            });

            render();
            return $wrap;
        }
        function sendAiPrompt(raw) {
            var q = $.trim(raw);
            if (!q) return;
            $('<div class="ai-msg ai-msg-user"></div>').text(q).appendTo($aiMessages);
            saveRecentChat(q);
            $aiPromptInput.val('');

            var $reply = $('<div class="ai-msg ai-msg-bot"></div>').appendTo($aiMessages);
            var $thinking = $('<div class="ai-thinking"><span></span><span></span><span></span></div>').appendTo($reply);
            $aiMessages.scrollTop($aiMessages[0].scrollHeight);

            var allItems = collectAiListings();
            var ql = q.toLowerCase();
            var smart = allItems.filter(function (it) {
                var hay = (it.title + ' ' + it.meta + ' ' + it.category + ' ' + it.location + ' ' + it.intent).toLowerCase();
                return hay.indexOf(ql) !== -1;
            });
            var displayItems = smart.length ? smart : allItems;
            var streamText = smart.length
                ? ('Found ' + displayItems.length + ' matching properties in ' + aiCity + ' for "' + q + '":')
                : ('Here are matching listings in ' + aiCity + ' for "' + q + '":');

            setTimeout(function () {
                $thinking.remove();
                var $p = $('<p class="mb-1"></p>').appendTo($reply);
                var words = streamText.split(' ');
                var wi = 0;
                var streamTimer = setInterval(function () {
                    $p.text(words.slice(0, wi + 1).join(' '));
                    wi++;
                    $aiMessages.scrollTop($aiMessages[0].scrollHeight);
                    if (wi >= words.length) {
                        clearInterval(streamTimer);
                        $reply.append(buildAiResultsWidget(displayItems, q));
                        $aiMessages.scrollTop($aiMessages[0].scrollHeight);
                    }
                }, 32);
            }, 320);
        }

        window.openGharAiModal = function (initialPrompt) {
            $aiOverlay.addClass('is-open').attr('aria-hidden', 'false');
            $('body').addClass('ai-modal-open');
            $('#chatToggleBtn').attr('aria-expanded', 'true');
            $('#chatUnreadBadge').hide();
            if (!$aiMessages.children().length) resetAiMessages();
            renderRecentChats();
            if (initialPrompt) {
                sendAiPrompt(initialPrompt);
            }
            // Only auto-focus on desktop; on mobile let users view welcome chips without keyboard/zoom jump
            if (window.matchMedia('(min-width: 768px)').matches) {
                setTimeout(function () { $aiPromptInput.trigger('focus'); }, 120);
            }
        };
        function closeGharAiModal() {
            $aiOverlay.removeClass('is-open').attr('aria-hidden', 'true');
            $('body').removeClass('ai-modal-open');
            $('#chatToggleBtn').attr('aria-expanded', 'false');
        }

        $('#chatToggleBtn').on('click', function () {
            if ($aiOverlay.hasClass('is-open')) closeGharAiModal();
            else window.openGharAiModal();
        });
        $('#aiModalCloseBtn').on('click', closeGharAiModal);
        $aiOverlay.on('click', function (e) {
            if (e.target === this) closeGharAiModal();
        });
        $(document).on('keydown', function (e) {
            if (e.key === 'Escape' && $aiOverlay.hasClass('is-open')) closeGharAiModal();
        });
        $('#aiNewSearchBtn').on('click', function () {
            resetAiMessages();
            $aiPromptInput.trigger('focus');
        });
        $('#aiThemeToggleBtn').on('click', function () {
            var dark = !$aiSheet.hasClass('is-dark');
            $aiSheet.toggleClass('is-dark', dark);
            $(this).find('i').toggleClass('fa-moon', !dark).toggleClass('fa-sun', dark);
            $(this).find('span').text(dark ? 'Light Mode' : 'Dark Mode');
        });
        $('#aiCityBtn').on('click', function (e) {
            e.stopPropagation();
            $('#aiCityDropdown').toggleClass('d-none');
            if (!$('#aiCityDropdown').hasClass('d-none')) $('#aiCitySearch').val('').trigger('input').focus();
        });
        $('#aiCitySearch').on('click', function (e) { e.stopPropagation(); }).on('input', function () {
            var term = $(this).val().toLowerCase();
            $('#aiCityList li').each(function () {
                $(this).toggle($(this).text().toLowerCase().indexOf(term) !== -1);
            });
        });
        $('#aiCityList').on('click', 'li', function () {
            aiCity = $(this).data('city');
            $('#aiSelectedCity').text(aiCity);
            $aiPromptInput.attr('placeholder', 'Ask about ' + aiCity + '...');
            $('#aiCityDropdown').addClass('d-none');
        });
        $(document).on('click', function (e) {
            if (!$(e.target).closest('#aiCityWrap').length) $('#aiCityDropdown').addClass('d-none');
        });
        $('#aiChatForm').on('submit', function (e) {
            e.preventDefault();
            sendAiPrompt($aiPromptInput.val());
        });

        // Voice Input Support (Web Speech API)
        var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        var aiRec = null;
        $('#aiVoiceBtn').on('click', function () {
            var $btn = $(this);
            if (!SpeechRec) {
                $aiPromptInput.attr('placeholder', 'Voice not supported in this browser — type here...').focus();
                return;
            }
            if ($btn.hasClass('is-listening') && aiRec) {
                aiRec.stop();
                return;
            }
            aiRec = new SpeechRec();
            aiRec.lang = 'en-US';
            aiRec.interimResults = false;
            $btn.addClass('is-listening');
            aiRec.onresult = function (ev) {
                var transcript = ev.results[0][0].transcript;
                $aiPromptInput.val(transcript);
                sendAiPrompt(transcript);
            };
            aiRec.onend = function () { $btn.removeClass('is-listening'); };
            aiRec.onerror = function () { $btn.removeClass('is-listening'); };
            aiRec.start();
        });

        // Header animated ad banner rotation
        var $adSlides = $('#topBarAdBanner .ad-slide');
        if ($adSlides.length > 1) {
            var adIndex = 0;
            setInterval(function () {
                $adSlides.eq(adIndex).removeClass('is-active');
                adIndex = (adIndex + 1) % $adSlides.length;
                $adSlides.eq(adIndex).addClass('is-active');
            }, 3600);
        }

        // Bumper offer property showcase rotation (smooth in & out)
        var $bumper = $('#bumperShowcase');
        var $bumperSlides = $bumper.find('.bumper-slide');
        var $bumperDots = $bumper.find('.bumper-dot');
        if ($bumperSlides.length > 1) {
            var bIndex = 0;
            var bBusy = false;
            function showBumper(idx) {
                if (idx === bIndex || bBusy) return;
                bBusy = true;
                var $curr = $bumperSlides.eq(bIndex);
                var $next = $bumperSlides.eq(idx);
                $bumperDots.removeClass('is-active').eq(idx).addClass('is-active');
                $curr.removeClass('is-active').addClass('is-leaving');
                setTimeout(function () {
                    $curr.removeClass('is-leaving');
                    $next.addClass('is-entering');
                    // force reflow so entering transition plays smoothly
                    if ($next[0]) void $next[0].offsetWidth;
                    $next.removeClass('is-entering').addClass('is-active');
                    bIndex = idx;
                    setTimeout(function () { bBusy = false; }, 430);
                }, 260);
            }
            var bumperTimer = setInterval(function () {
                showBumper((bIndex + 1) % $bumperSlides.length);
            }, 5200);
            $bumper.find('.bumper-next').on('click', function () {
                clearInterval(bumperTimer);
                showBumper((bIndex + 1) % $bumperSlides.length);
            });
            $bumper.find('.bumper-prev').on('click', function () {
                clearInterval(bumperTimer);
                showBumper((bIndex - 1 + $bumperSlides.length) % $bumperSlides.length);
            });
            $bumperDots.on('click', function () {
                clearInterval(bumperTimer);
                showBumper($(this).data('slide'));
            });

            // Mobile touch swipe support (stops auto-rotation on interaction)
            var bTouchStartX = 0;
            var bTouchEndX = 0;
            $bumper.on('touchstart', function (e) {
                var touches = e.originalEvent && e.originalEvent.touches;
                if (!touches || !touches.length) return;
                bTouchStartX = touches[0].clientX;
                bTouchEndX = bTouchStartX;
                clearInterval(bumperTimer);
            });
            $bumper.on('touchmove', function (e) {
                var touches = e.originalEvent && e.originalEvent.touches;
                if (!touches || !touches.length) return;
                bTouchEndX = touches[0].clientX;
            });
            $bumper.on('touchend', function () {
                var diff = bTouchStartX - bTouchEndX;
                if (Math.abs(diff) > 45) {
                    if (diff > 0) showBumper((bIndex + 1) % $bumperSlides.length);
                    else showBumper((bIndex - 1 + $bumperSlides.length) % $bumperSlides.length);
                }
            });
        }

        // Unified Property Listings Workspace (/portfolio/)
        var $lw = $('#listingsWorkspace');
        if ($lw.length) {
            var state = {
                intent: 'all',
                mainCategory: 'all',
                category: 'all',
                location: 'all',
                palika: 'all',
                locality: 'all',
                radius: 0,
                mapLocation: '',
                furnishing: 'all',
                rooms: 'all',
                commute: 'all',
                facing: 'all',
                roadType: 'all',
                possession: 'all',
                water: 'all',
                ownership: 'all',
                structure: 'all',
                sizeUnit: 'sqft',
                minBudget: '',
                maxBudget: '',
                minSize: '',
                maxSize: '',
                query: '',
                amenities: {}
            };

            // Load AMENITY_GROUPS from Django single source of truth (#gnAmenitiesData)
            var AMENITY_GROUPS = [];
            try {
                var amenDataEl = document.getElementById('gnAmenitiesData');
                if (amenDataEl && amenDataEl.textContent) {
                    AMENITY_GROUPS = JSON.parse(amenDataEl.textContent);
                }
            } catch (e) {}
            if (!AMENITY_GROUPS.length) AMENITY_GROUPS = [
                {
                    id: 'basic', title: 'Basic Amenities', forTypes: 'building', open: true,
                    items: [
                        { key: 'balcony', label: 'Balcony / Terrace', kw: ['balcon', 'terrace', 'veranda'], forTypes: 'residential' },
                        { key: 'parking', label: 'Car / Bike Parking', kw: ['parking', 'garage'], parkCheck: true },
                        { key: 'lift', label: 'Elevator / Lift', kw: ['lift', 'elevator'], cats: ['apartment', 'office', 'commercial'] },
                        { key: 'water', label: '24 x 7 Water / Boring', kw: ['water', 'boring', 'tank'], cats: ['house', 'apartment', 'villa', 'bungalow'] },
                        { key: 'municipal_water', label: 'Municipal Water Supply', kw: ['municipal', 'water', 'reserve', '24h'] },
                        { key: 'water_tank', label: 'Underground / Overhead Tank', kw: ['tank', 'water', 'reserve'], cats: ['house', 'bungalow', 'villa'] },
                        { key: 'power', label: 'Power Backup / Generator', kw: ['power', 'backup', 'generator', 'inverter'] },
                        { key: 'three_phase', label: '3-Phase Electricity', kw: ['3-phase', 'three phase', 'electricity', 'power'] },
                        { key: 'solar', label: 'Solar Water Heater', kw: ['solar', 'heater'] },
                        { key: 'wifi', label: 'High-Speed Fiber / Wi-Fi', kw: ['wifi', 'fiber', 'internet'], cats: ['office', 'apartment'] },
                        { key: 'ev', label: 'EV Charging Point', kw: ['ev', 'charging', 'electric'] },
                        { key: 'laundry', label: 'Laundry / Washing Area', kw: ['laundry', 'washing'] },
                        { key: 'waste', label: 'Waste Management', kw: ['waste', 'disposal', 'colony', 'apartment'] }
                    ]
                },
                {
                    id: 'interior', title: 'Interior Features', forTypes: 'residential',
                    items: [
                        { key: 'kitchen', label: 'Modular Kitchen', kw: ['modular', 'kitchen'] },
                        { key: 'chimney', label: 'Exhaust & Chimney', kw: ['chimney', 'exhaust', 'modular', 'kitchen'] },
                        { key: 'wardrobe', label: 'Wardrobe / Built-in Closet', kw: ['wardrobe', 'closet', 'furnished'] },
                        { key: 'attached_bath', label: 'Attached Bathrooms', kw: ['attached', 'bath', 'bhk'] },
                        { key: 'dining', label: 'Separate Dining Room', kw: ['dining', 'bhk'] },
                        { key: 'living', label: 'Separate Living Room', kw: ['living', 'lounge', 'bhk'] },
                        { key: 'study', label: 'Study Room', kw: ['study', 'office'] },
                        { key: 'puja', label: 'Prayer / Puja Room', kw: ['puja', 'prayer', 'mandir'] },
                        { key: 'store', label: 'Store / Pantry Room', kw: ['store', 'pantry'] },
                        { key: 'wood_floor', label: 'Wooden / Parquet Flooring', kw: ['wooden', 'parquet', 'luxury'] },
                        { key: 'marble_floor', label: 'Marble / Granite Flooring', kw: ['marble', 'granite', 'luxury'] },
                        { key: 'false_ceiling', label: 'False Ceiling & Lights', kw: ['ceiling', 'modern'] },
                        { key: 'double_glazed', label: 'Double Glazed Windows', kw: ['glazed', 'soundproof'] },
                        { key: 'ac', label: 'Central AC / Heating', kw: ['ac', 'air', 'heating', 'furnished'] }
                    ]
                },
                {
                    id: 'security', title: 'Security & Safety', forTypes: 'building',
                    items: [
                        { key: 'security', label: '24 x 7 Security Guard', kw: ['security', 'guard', 'gated', 'colony'] },
                        { key: 'cctv', label: 'CCTV in Common Areas', kw: ['cctv', 'camera', 'security', 'colony'] },
                        { key: 'gated', label: 'Gated Community', kw: ['gated', 'colony', 'housing'] },
                        { key: 'intercom', label: 'Intercom Facility', kw: ['intercom', 'colony', 'apartment'] },
                        { key: 'fire', label: 'Fire Safety / Extinguisher', kw: ['fire', 'safety'], cats: ['office', 'commercial', 'apartment'] },
                        { key: 'emergency_exit', label: 'Emergency Staircase / Exit', kw: ['emergency', 'staircase', 'office', 'commercial'] },
                        { key: 'noowner', label: 'No Owner (Independent)', kw: ['independent', '0% brokerage', 'bungalow', 'villa'] },
                        { key: 'boundary', label: 'Boundary / Compound Wall', kw: ['boundary', 'wall', 'gated', 'bungalow'] },
                        { key: 'steel_gate', label: 'Heavy Steel Gate', kw: ['gate', 'steel', 'gated', 'compound', 'colony'] },
                        { key: 'quiet_colony', label: 'Quiet Colony Road', kw: ['quiet', 'colony', 'peaceful', 'residential'] }
                    ]
                },
                {
                    id: 'road', title: 'Road & Accessibility', forTypes: 'all',
                    items: [
                        { key: 'ringroad', label: 'Near Ring Road', kw: ['ring road', 'highway', 'main road'] },
                        { key: 'highway', label: 'Near Highway', kw: ['highway', 'ring road'] },
                        { key: 'mainroad', label: 'Main Road Touch', kw: ['main road', 'highway'] },
                        { key: 'pavedroad', label: 'Blacktopped / Pitched Road', kw: ['blacktop', 'pitched', 'road'] },
                        { key: 'wideroad', label: '20 ft+ Wide Road Access', kw: ['20 ft', '24 ft', '30 ft', 'highway'] },
                        { key: 'transit', label: 'Near Public Transport / Bus', kw: ['ring road', 'bus', 'transit', 'main road'] },
                        { key: 'twowheeler', label: 'Two-Wheeler Accessible', kw: ['road', 'access'] },
                        { key: 'corner', label: 'Corner Plot / 2-Side Road', kw: ['corner', '2-side', 'double'] },
                        { key: 'wheelchair', label: 'Wheelchair / Ground Access', kw: ['ground', 'wheelchair', 'lift'] }
                    ]
                },
                {
                    id: 'location', title: 'Location & Nearby Facilities', forTypes: 'all',
                    items: [
                        { key: 'school', label: 'Near School / College', kw: ['school', 'college', 'campus'] },
                        { key: 'hospital', label: 'Near Hospital / Clinic', kw: ['hospital', 'clinic', 'medical'] },
                        { key: 'market', label: 'Attached Market / Supermarket', kw: ['market', 'supermarket', 'main road', 'ring road'] },
                        { key: 'mall', label: 'Near Shopping Mall', kw: ['mall', 'shopping', 'durbar marg', 'pulchowk'] },
                        { key: 'airport', label: 'Near Airport', kw: ['airport', 'koteshwor', 'baneshwor', 'sinamangal'] },
                        { key: 'bank', label: 'Near Bank / Gov. Office', kw: ['bank', 'office', 'durbar marg', 'baneshwor'] },
                        { key: 'temple', label: 'Near Temple / Religious Place', kw: ['temple', 'pashupati', 'patan', 'swoyambhu'] },
                        { key: 'park', label: 'Near Park / Open Space', kw: ['park', 'open', 'lakeside', 'godawari'] },
                        { key: 'peaceful', label: 'Peaceful Residential Area', kw: ['peaceful', 'residential', 'colony', 'bhaisepati', 'budhanilkantha'] },
                        { key: 'hub', label: 'Commercial / Business Hub', kw: ['commercial', 'business', 'corporate', 'durbar marg', 'baneshwor'] }
                    ]
                },
                {
                    id: 'legal', title: 'Legal & Documentation (Nepal)', forTypes: 'all', open: true,
                    items: [
                        { key: 'lalpurja', label: 'Lalpurja Available', kw: ['lalpurja', 'verified', 'plot', 'house', 'land'] },
                        { key: 'clear_title', label: 'Clear Ownership / Title', kw: ['verified', 'clear', 'title'] },
                        { key: 'no_dispute', label: 'No Legal Disputes', kw: ['verified'] },
                        { key: 'no_mortgage', label: 'No Bank Mortgage', kw: ['verified'] },
                        { key: 'loan', label: 'Bank Loan Eligible', kw: ['verified', 'lalpurja', 'house', 'land'] },
                        { key: 'approved_plan', label: 'Approved Building Plan (Naksa)', kw: ['verified', 'naksa', 'newly built', 'house'] },
                        { key: 'completion_cert', label: 'Completion Certificate', kw: ['verified', 'newly built'] },
                        { key: 'muni_approved', label: 'Municipality Approved', kw: ['verified', 'municipality'] },
                        { key: 'malpot', label: 'Malpot / Property Tax Cleared', kw: ['verified', 'malpot'] },
                        { key: 'kitta_charkilla', label: 'Kitta & Charkilla Verified', kw: ['verified', 'plot', 'land', 'aana'] },
                        { key: 'ready_reg', label: 'Ready for Registration', kw: ['verified', 'ready'] }
                    ]
                },
                {
                    id: 'building', title: 'Building & Construction', forTypes: 'building',
                    items: [
                        { key: 'earthquake', label: 'Earthquake-Resistant / RCC', kw: ['earthquake', 'rcc', 'newly built', 'modern'] },
                        { key: 'newly_built', label: 'Newly Constructed', kw: ['newly built', 'new', 'modern'] },
                        { key: 'renovated', label: 'Recently Renovated', kw: ['renovated', 'ready'] },
                        { key: 'under_const', label: 'Under Construction', kw: ['under construction', 'upcoming'] },
                        { key: 'shutter', label: 'With Shutter (Ground Floor)', kw: ['shutter', 'retail'], cats: ['shop'] },
                        { key: 'basement', label: 'Basement / Wide Staircase', kw: ['basement', 'staircase', 'commercial'] },
                        { key: 'natural_light', label: 'Natural Lighting & Ventilation', kw: ['sunny', 'light', 'ventilation', 'south', 'east'] },
                        { key: 'rainwater', label: 'Rainwater Harvesting', kw: ['rainwater', 'solar'] },
                        { key: 'septic', label: 'Septic Tank / Sewerage', kw: ['sewerage', 'drainage', 'septic'] },
                        { key: 'immediate_poss', label: 'Immediate Possession', kw: ['immediate', 'ready', 'available'] },
                        { key: 'hill_view', label: 'Hill / Mountain View', kw: ['hill', 'mountain', 'view', 'budhanilkantha', 'nagarkot'] },
                        { key: 'facing_se', label: 'South-East Facing', kw: ['south-east', 'south east'] },
                        { key: 'facing_e', label: 'East Facing', kw: ['east facing', 'east'] },
                        { key: 'facing_s', label: 'South Facing', kw: ['south facing', 'south'] },
                        { key: 'facing_w', label: 'West Facing', kw: ['west facing', 'west'] },
                        { key: 'facing_n', label: 'North Facing', kw: ['north facing', 'north'] }
                    ]
                },
                {
                    id: 'outdoor', title: 'Outdoor & Community', forTypes: 'residential',
                    items: [
                        { key: 'garden', label: 'Private Garden / Lawn', kw: ['garden', 'lawn', 'bungalow', 'villa'] },
                        { key: 'rooftop', label: 'Rooftop / Terrace Garden', kw: ['rooftop', 'terrace', 'penthouse'] },
                        { key: 'play_area', label: "Children's Play Area", kw: ['play', 'colony', 'housing'] },
                        { key: 'community_hall', label: 'Community Hall', kw: ['community', 'hall', 'colony'] },
                        { key: 'clubhouse', label: 'Clubhouse / Gym', kw: ['gym', 'club', 'colony'] },
                        { key: 'pool', label: 'Swimming Pool', kw: ['pool'] },
                        { key: 'jogging', label: 'Jogging Track / Yoga Area', kw: ['jogging', 'yoga', 'colony'] },
                        { key: 'visitor_park', label: 'Visitor / Bicycle Parking', kw: ['parking', 'visitor'] },
                        { key: 'servant', label: 'Servant Quarter', kw: ['servant', 'bungalow', 'villa'], excludeCats: ['apartment', 'studio'] },
                        { key: 'pet', label: 'Pet Friendly', kw: ['pet', 'bungalow', 'house'] }
                    ]
                },
                {
                    id: 'land_feat', title: 'Land & Plot Features', forTypes: 'land',
                    items: [
                        { key: 'flat_land', label: 'Flat / Level Land', kw: ['flat', 'level', 'plot', 'aana'] },
                        { key: 'sloped_hill', label: 'Sloped / Hill View Land', kw: ['hill', 'view', 'nagarkot', 'budhanilkantha', 'chobhar'] },
                        { key: 'river_view', label: 'River / Lake View', kw: ['lake', 'river', 'lakeside', 'bagmati'] },
                        { key: 'facing_es', label: 'East / South Facing Plot', kw: ['east', 'south'] },
                        { key: 'facing_nw', label: 'North / West Facing Plot', kw: ['north', 'west'] },
                        { key: 'road_facing_plot', label: 'Road-Facing / Registered Plot', kw: ['plot', 'road', 'aana'] },
                        { key: 'plot_wall', label: 'Plot with Boundary Wall', kw: ['wall', 'boundary', 'plot'] },
                        { key: 'plot_utilities', label: 'Water, Electricity & Drainage', kw: ['water', 'electricity', 'drainage', 'plot'] },
                        { key: 'suit_housing', label: 'Suitable for Housing', kw: ['residential', 'housing', 'plot'] },
                        { key: 'suit_comm', label: 'Suitable for Commercial', kw: ['commercial', 'main road', 'highway', 'plot'] }
                    ]
                }
            ];

            var AMENITY_INDEX = {};
            AMENITY_GROUPS.forEach(function (g) {
                g.items.forEach(function (it) { AMENITY_INDEX[it.key] = it; });
            });

            // Sync CATEGORY_TYPES from Django single source of truth (#gnCategoriesData)
            var CATEGORY_TYPES = {};
            try {
                var catDataEl = document.getElementById('gnCategoriesData');
                if (catDataEl && catDataEl.textContent) {
                    CATEGORY_TYPES = JSON.parse(catDataEl.textContent);
                }
            } catch (e) {}
            if (!Object.keys(CATEGORY_TYPES).length) CATEGORY_TYPES = {
                'residential': {
                    label: 'Residential Properties',
                    items: [
                        { val: 'house', label: 'Home / Independent House' },
                        { val: 'apartment', label: 'Apartment / Flat' },
                        { val: 'villa', label: 'Villa / Luxury Villa' },
                        { val: 'bungalow', label: 'Bungalow' },
                        { val: 'penthouse', label: 'Penthouse' },
                        { val: 'duplex', label: 'Duplex / Semi-Detached' },
                        { val: 'triplex', label: 'Triplex House' },
                        { val: 'townhouse', label: 'Row House / Townhouse' },
                        { val: 'builder_floor', label: 'Builder / Residential Floor' },
                        { val: 'studio', label: 'Studio / 1 RK' },
                        { val: 'serviced_apt', label: 'Serviced Apartment' },
                        { val: 'shared_apt', label: 'Shared Apartment' },
                        { val: 'cottage', label: 'Cottage / Holiday Home' },
                        { val: 'newari_house', label: 'Traditional / Newari House' },
                        { val: 'colony', label: 'Colony / Residential Complex' },
                        { val: 'senior_living', label: 'Retirement / Senior Living' },
                        { val: 'staff_quarters', label: 'Staff Quarters' }
                    ]
                },
                'land_cat': {
                    label: 'Land & Plots',
                    items: [
                        { val: 'land', label: 'Residential Housing Plot' },
                        { val: 'commercial_plot', label: 'Commercial Plot' },
                        { val: 'mixed_land', label: 'Mixed-Use Land' },
                        { val: 'dev_land', label: 'Development Land' },
                        { val: 'inst_land', label: 'Institutional Land' },
                        { val: 'land_house', label: 'Land with House' },
                        { val: 'land_structure', label: 'Land with Structure' },
                        { val: 'hill_land', label: 'Hill / Mountain Land' },
                        { val: 'river_land', label: 'Riverfront Land' },
                        { val: 'subdivision', label: 'Plot Subdivision / Ghaderi' },
                        { val: 'industrial', label: 'Industrial / Factory Plot' }
                    ]
                },
                'commercial_cat': {
                    label: 'Commercial Properties',
                    items: [
                        { val: 'commercial', label: 'Business / Commercial Building' },
                        { val: 'office', label: 'Office Space / Corporate Floor' },
                        { val: 'shop', label: 'Shutter & Retail Shop' },
                        { val: 'showroom', label: 'Showroom / Department Store' },
                        { val: 'shopping_complex', label: 'Shopping Complex' },
                        { val: 'business_centre', label: 'Business Centre' },
                        { val: 'coworking', label: 'Co-working Space' },
                        { val: 'bank_space', label: 'Bank / Financial Space' },
                        { val: 'restaurant_space', label: 'Restaurant / Cafe Space' },
                        { val: 'warehouse', label: 'Warehouse / Logistics Centre' },
                        { val: 'cold_storage', label: 'Cold Storage Facility' },
                        { val: 'factory', label: 'Factory / Industrial Building' },
                        { val: 'workshop', label: 'Workshop / Garage' },
                        { val: 'petrol_pump', label: 'Petrol Pump / Fuel Station' }
                    ]
                },
                'hospitality': {
                    label: 'Hospitality Properties',
                    items: [
                        { val: 'hotel_bldg', label: 'Hotel Building' },
                        { val: 'resort', label: 'Resort / Spa Property' },
                        { val: 'hostel', label: 'Hostel / PG / Tourist Lodge' },
                        { val: 'homestay', label: 'Homestay Property' },
                        { val: 'banquet', label: 'Banquet Hall / Marriage Palace' },
                        { val: 'convention', label: 'Convention / Conference Centre' },
                        { val: 'restaurant_bldg', label: 'Restaurant with Building' },
                        { val: 'camping', label: 'Camping / Glamping Site' },
                        { val: 'recreational', label: 'Recreational Property' }
                    ]
                },
                'institutional': {
                    label: 'Institutional Properties',
                    items: [
                        { val: 'school_bldg', label: 'School / Educational Building' },
                        { val: 'college_bldg', label: 'College / University Building' },
                        { val: 'training', label: 'Training Centre' },
                        { val: 'hospital_bldg', label: 'Hospital / Medical Building' },
                        { val: 'clinic', label: 'Clinic / Diagnostic / Nursing' },
                        { val: 'daycare', label: 'Daycare / Old Age Home' },
                        { val: 'ngo_office', label: 'NGO / INGO / Gov. Office' },
                        { val: 'community_hall', label: 'Community Hall' },
                        { val: 'sports_gym', label: 'Sports Complex / Gym Centre' }
                    ]
                },
                'agricultural_cat': {
                    label: 'Agricultural Properties',
                    items: [
                        { val: 'agricultural', label: 'Agricultural / Khet Land' },
                        { val: 'agri_farm', label: 'Agricultural / Orchard Farm' },
                        { val: 'dairy_poultry', label: 'Dairy / Poultry / Animal Farm' },
                        { val: 'fish_farm', label: 'Fish Farm / Aquaculture' },
                        { val: 'greenhouse', label: 'Greenhouse / Nursery' },
                        { val: 'farmhouse', label: 'Farmhouse / Retreat' }
                    ]
                },
                'special': {
                    label: 'Special Purpose Properties',
                    items: [
                        { val: 'parking_lot', label: 'Parking Lot / Basement Parking' },
                        { val: 'garage', label: 'Garage' },
                        { val: 'storage', label: 'Storage Unit / Self-Storage' },
                        { val: 'religious', label: 'Religious Property (Temple / Gumba)' }
                    ]
                }
            };

            var DISTRICT_PALIKAS = {
                'all': [
                    'Kathmandu Metropolitan', 'Budhanilkantha Municipality', 'Tokha Municipality', 'Kirtipur Municipality',
                    'Lalitpur Metropolitan', 'Mahalaxmi Municipality', 'Godawari Municipality',
                    'Bhaktapur Municipality', 'Madhyapur Thimi Municipality', 'Suryabinayak Municipality', 'Changunarayan Municipality',
                    'Pokhara Metropolitan', 'Bharatpur Metropolitan', 'Biratnagar Metropolitan', 'Butwal Sub-Metropolitan', 'Hetauda Sub-Metropolitan'
                ],
                'kathmandu': ['Kathmandu Metropolitan', 'Budhanilkantha Municipality', 'Tokha Municipality', 'Tarakeshwar Municipality', 'Nagarjun Municipality', 'Kirtipur Municipality', 'Chandragiri Municipality', 'Gokarneshwar Municipality', 'Kageshwori Manohara Municipality', 'Shankharapur Municipality', 'Dakshinkali Municipality'],
                'lalitpur': ['Lalitpur Metropolitan', 'Mahalaxmi Municipality', 'Godawari Municipality', 'Konjyosom Rural Municipality', 'Bagmati Rural Municipality', 'Mahankal Rural Municipality'],
                'bhaktapur': ['Bhaktapur Municipality', 'Madhyapur Thimi Municipality', 'Suryabinayak Municipality', 'Changunarayan Municipality'],
                'pokhara': ['Pokhara Metropolitan', 'Annapurna Rural Municipality', 'Machhapuchchhre Rural Municipality', 'Madi Rural Municipality', 'Rupa Rural Municipality'],
                'chitwan': ['Bharatpur Metropolitan', 'Ratnanagar Municipality', 'Khairahani Municipality', 'Kalika Municipality', 'Rapti Municipality', 'Madi Municipality'],
                'kavre': ['Banepa Municipality', 'Dhulikhel Municipality', 'Panauti Municipality', 'Panchkhal Municipality', 'Namobuddha Municipality'],
                'morang': ['Biratnagar Metropolitan', 'Sundarharaicha Municipality', 'Belbari Municipality', 'Pathari Shanishchare Municipality', 'Urlabari Municipality'],
                'sunsari': ['Dharan Sub-Metropolitan', 'Itahari Sub-Metropolitan', 'Inaruwa Municipality', 'Duhabi Municipality'],
                'rupandehi': ['Butwal Sub-Metropolitan', 'Siddharthanagar Municipality', 'Tilottama Municipality', 'Sainamaina Municipality', 'Devdaha Municipality'],
                'makwanpur': ['Hetauda Sub-Metropolitan', 'Thaha Municipality', 'Manahari Rural Municipality'],
                'jhapa': ['Birtamod Municipality', 'Mechinagar Municipality', 'Damak Municipality', 'Bhadrapur Municipality', 'Kankai Municipality'],
                'banke': ['Nepalgunj Sub-Metropolitan', 'Kohalpur Municipality', 'Khajura Rural Municipality'],
                'kailali': ['Dhangadhi Sub-Metropolitan', 'Tikapur Municipality', 'Ghodaghodi Municipality', 'Lamkichuha Municipality']
            };

            var LOCALITY_COORDS = {
                'budhanilkantha': [27.765, 85.362], 'maharajgunj': [27.736, 85.331], 'jhamsikhel': [27.684, 85.308],
                'bhaisepati': [27.648, 85.301], 'baneshwor': [27.691, 85.342], 'sanepa': [27.686, 85.303],
                'kupondole': [27.686, 85.318], 'imadol': [27.660, 85.347], 'durbar marg': [27.711, 85.318],
                'sitapaila': [27.714, 85.274], 'lazimpat': [27.721, 85.321], 'suryabinayak': [27.665, 85.425],
                'nagarkot': [27.717, 85.520], 'thimi': [27.679, 85.388], 'pulchowk': [27.679, 85.317],
                'koteshwor': [27.677, 85.349], 'baluwatar': [27.727, 85.329], 'chobhar': [27.661, 85.291],
                'patan': [27.676, 85.325], 'hattigauda': [27.752, 85.344], 'lokanthali': [27.674, 85.364],
                'kalanki': [27.693, 85.281], 'lakeside': [28.209, 83.959], 'birauta': [28.187, 83.972]
            };

            function haversineKm(a, b) {
                var R = 6371;
                var dLat = (b[0] - a[0]) * Math.PI / 180;
                var dLon = (b[1] - a[1]) * Math.PI / 180;
                var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                    Math.cos(a[0] * Math.PI / 180) * Math.cos(b[0] * Math.PI / 180) *
                    Math.sin(dLon / 2) * Math.sin(dLon / 2);
                return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
            }

            function parseMapCenter(raw, selectedLoc) {
                if (raw) {
                    var m = raw.match(/[@q=](-?\d+\.\d+),\s*(-?\d+\.\d+)/) || raw.match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
                    if (m) return { coords: [parseFloat(m[1]), parseFloat(m[2])], label: 'Pinned Map Location' };
                    var lower = raw.toLowerCase();
                    for (var k in LOCALITY_COORDS) {
                        if (lower.indexOf(k) !== -1) return { coords: LOCALITY_COORDS[k], label: k };
                    }
                }
                if (selectedLoc && selectedLoc !== 'all' && LOCALITY_COORDS[selectedLoc]) {
                    return { coords: LOCALITY_COORDS[selectedLoc], label: selectedLoc };
                }
                return null;
            }

            var mapPreviewData = [
                { title: 'Budhanilkantha Luxury Bungalow', price: 'Rs. 2.95 Cr', meta: '5 BHK • 6 Aana • Budhanilkantha, Kathmandu', img: '/static/img/portfolio-1.jpg' },
                { title: 'Jhamsikhel Sky Apartment', price: 'Rs. 58,000 / mo', meta: '3 BHK • 1,650 Sq.Ft. • Jhamsikhel, Lalitpur', img: '/static/img/portfolio-2.jpg' },
                { title: 'Bhaisepati Prime Residential Plot', price: 'Rs. 45 Lakh / Aana', meta: '8 Aana • 20 ft Road • Bhaisepati, Lalitpur', img: '/static/img/portfolio-3.jpg' },
                { title: 'Durbar Marg Corporate Floor', price: 'Rs. 1.10 Lakh / mo', meta: '6 Rooms • 2,200 Sq.Ft. • Durbar Marg, Kathmandu', img: '/static/img/portfolio-4.jpg' },
                { title: 'New Baneshwor Commercial Complex', price: 'Rs. 7.20 Cr', meta: '18 Rooms • 7.5 Aana • Baneshwor, Kathmandu', img: '/static/img/portfolio-5.jpg' },
                { title: 'Lakeside Double-Shutter Retail Space', price: 'Rs. 38,000 / mo', meta: '2 Shutters • 540 Sq.Ft. • Lakeside, Pokhara', img: '/static/img/portfolio-6.jpg' }
            ];

            function readUrlParams() {
                var params = new URLSearchParams(window.location.search);
                var type = params.get('type');
                var cat = params.get('category');
                var loc = params.get('location');
                var q = params.get('q');
                if (type === 'sale' || type === 'rent' || type === 'commercial') state.intent = type;
                if (cat) state.category = cat;
                if (loc) state.location = loc;
                if (q) { state.query = q; $('#lwSearchInput').val(q); }
            }

            function syncUI() {
                $('.lw-intent-btn').removeClass('is-active').filter('[data-intent="' + state.intent + '"]').addClass('is-active');
                $('.lw-drawer-chips[data-group="intent"] .lw-dchip').removeClass('is-active').filter('[data-val="' + state.intent + '"]').addClass('is-active');
                var $mainCatOpt = $('#lwMainCatOptions .lw-select2-option').removeClass('is-selected').filter('[data-val="' + state.mainCategory + '"]').addClass('is-selected');
                var mainCatLabel = $mainCatOpt.find('.lw-opt-label').text() || $mainCatOpt.text();
                $('#lwMainCatTrigger .lw-select2-value').text($mainCatOpt.length ? mainCatLabel : 'All Categories');
                var $selOpt = $('#lwPropTypeOptions .lw-select2-option').removeClass('is-selected').filter('[data-val="' + state.category + '"]').addClass('is-selected');
                var selLabel = $selOpt.find('.lw-opt-label').text() || $selOpt.text();
                $('#lwPropTypeTrigger .lw-select2-value').text($selOpt.length ? selLabel : 'All Property Types');
                var $distOpt = $('#lwDistrictOptions .lw-select2-option').removeClass('is-selected').filter('[data-val="' + state.location + '"]').addClass('is-selected');
                var distLabel = $distOpt.find('.lw-opt-label').text() || $distOpt.text();
                $('#lwDistrictTrigger .lw-select2-value').text($distOpt.length ? distLabel : 'All Districts');

                var $palOpt = $('#lwPalikaOptions .lw-select2-option').removeClass('is-selected').filter('[data-val="' + state.palika + '"]').addClass('is-selected');
                var palLabel = $palOpt.find('.lw-opt-label').text() || $palOpt.text();
                $('#lwPalikaTrigger .lw-select2-value').text($palOpt.length ? palLabel : 'All Palikas');

                var $locOpt = $('#lwLocalityOptions .lw-select2-option').removeClass('is-selected').filter('[data-val="' + state.locality + '"]').addClass('is-selected');
                $('#lwLocalityTrigger .lw-select2-value').text($locOpt.length ? $locOpt.text() : 'All Localities');

                $('#lwRadiusSlider').val(state.radius || 0);
                $('#lwRadiusVal').text(Number(state.radius) > 0 ? state.radius + ' km' : 'Exact');
                $('#lwMapLocationInput').val(state.mapLocation);

                var $furnOpt = $('#lwFurnishingOptions .lw-select2-option').removeClass('is-selected').filter('[data-val="' + state.furnishing + '"]').addClass('is-selected');
                $('#lwFurnishingTrigger .lw-select2-value').text($furnOpt.length ? $furnOpt.text() : 'Any Furnishing');

                var $selRoomOpt = $('#lwRoomsOptions .lw-select2-option').removeClass('is-selected').filter('[data-val="' + state.rooms + '"]').addClass('is-selected');
                var roomLabel = $selRoomOpt.length ? ($selRoomOpt.find('.lw-opt-label').text() || $selRoomOpt.text()) : (state.rooms === 'all' ? 'Any Bedrooms' : state.rooms + ' BHK');
                $('#lwRoomsTrigger .lw-select2-value').text(roomLabel);
                var $commOpt = $('#lwCommuteOptions .lw-select2-option').removeClass('is-selected').filter('[data-val="' + state.commute + '"]').addClass('is-selected');
                $('#lwCommuteTrigger .lw-select2-value').text($commOpt.length ? $commOpt.text() : 'Any Commute');
                [
                    ['#lwFacingOptions', '#lwFacingTrigger', state.facing, 'Any Facing'],
                    ['#lwRoadTypeOptions', '#lwRoadTypeTrigger', state.roadType, 'Any Road Type'],
                    ['#lwPossessionOptions', '#lwPossessionTrigger', state.possession, 'Any Status'],
                    ['#lwWaterOptions', '#lwWaterTrigger', state.water, 'Any Water Supply'],
                    ['#lwOwnershipOptions', '#lwOwnershipTrigger', state.ownership, 'Any Ownership'],
                    ['#lwStructureOptions', '#lwStructureTrigger', state.structure, 'Any Structure']
                ].forEach(function (cfg) {
                    var $opt = $(cfg[0] + ' .lw-select2-option').removeClass('is-selected').filter('[data-val="' + cfg[2] + '"]').addClass('is-selected');
                    $(cfg[1] + ' .lw-select2-value').text($opt.length ? $opt.text() : cfg[3]);
                });
                $('#lwSizeUnit').val(state.sizeUnit || 'sqft');
                $('#lwKeywordInput').val(state.query);
                $('#lwAiClearBtn').toggleClass('d-none', !state.query);
                $('#lwMinBudget').val(state.minBudget);
                $('#lwMaxBudget').val(state.maxBudget);
                $('#lwMinSize').val(state.minSize);
                $('#lwMaxSize').val(state.maxSize);
                $('.lw-filter-check').each(function () {
                    var k = $(this).data('check');
                    $(this).prop('checked', !!(state.amenities && state.amenities[k]));
                });

                var chips = [];
                if (state.intent !== 'all') chips.push({ key: 'intent', label: 'Intent: ' + state.intent });
                if (state.mainCategory !== 'all') chips.push({ key: 'mainCategory', label: 'Category: ' + (CATEGORY_TYPES[state.mainCategory] ? CATEGORY_TYPES[state.mainCategory].label : state.mainCategory) });
                if (state.category !== 'all') chips.push({ key: 'category', label: 'Type: ' + state.category });
                if (state.location !== 'all') chips.push({ key: 'location', label: 'District: ' + state.location });
                if (state.palika !== 'all') chips.push({ key: 'palika', label: 'Palika: ' + state.palika });
                if (state.locality !== 'all') chips.push({ key: 'locality', label: 'Locality: ' + state.locality });
                if (state.mapLocation) chips.push({ key: 'mapLocation', label: 'Map Pin: ' + state.mapLocation.slice(0, 22) });
                if (Number(state.radius) > 0) chips.push({ key: 'radius', label: 'Radius: ' + state.radius + ' km' });
                if (state.furnishing !== 'all') chips.push({ key: 'furnishing', label: 'Furnishing: ' + state.furnishing });
                if (state.rooms !== 'all') chips.push({ key: 'rooms', label: 'Bedrooms: ' + state.rooms });
                if (state.commute !== 'all') chips.push({ key: 'commute', label: 'Commute: ' + state.commute });
                if (state.facing !== 'all') chips.push({ key: 'facing', label: 'Facing: ' + state.facing.replace('_', '-') });
                if (state.roadType !== 'all') chips.push({ key: 'roadType', label: 'Road: ' + state.roadType.replace('_', ' ') });
                if (state.possession !== 'all') chips.push({ key: 'possession', label: 'Status: ' + state.possession.replace('_', ' ') });
                if (state.water !== 'all') chips.push({ key: 'water', label: 'Water: ' + state.water.replace('_', ' ') });
                if (state.ownership !== 'all') chips.push({ key: 'ownership', label: 'Ownership: ' + state.ownership });
                if (state.structure !== 'all') chips.push({ key: 'structure', label: 'Structure: ' + state.structure.replace('_', ' ') });
                if (state.minBudget || state.maxBudget) chips.push({ key: 'budget', label: 'Budget Range' });
                if (state.minSize || state.maxSize) chips.push({ key: 'size', label: 'Size Range' });
                if (state.query) chips.push({ key: 'query', label: 'Search: "' + state.query + '"' });
                if (state.amenities) {
                    Object.keys(state.amenities).forEach(function (k) {
                        if (state.amenities[k]) {
                            var meta = AMENITY_INDEX[k];
                            chips.push({ key: 'amen:' + k, label: meta ? meta.label : k });
                        }
                    });
                }

                $('#lwFilterBadge').text(chips.length);
                var $chipsList = $('#lwChipsList').empty();
                chips.forEach(function (c) {
                    $('<span class="lw-active-chip"></span>')
                        .text(c.label + ' ')
                        .append($('<button type="button" aria-label="Remove filter">&times;</button>').on('click', function () {
                            if (c.key === 'budget') { state.minBudget = ''; state.maxBudget = ''; }
                            else if (c.key === 'size') { state.minSize = ''; state.maxSize = ''; }
                            else if (c.key === 'radius') { state.radius = 0; }
                            else if (c.key.indexOf('amen:') === 0) { delete state.amenities[c.key.slice(5)]; }
                            else state[c.key] = (c.key === 'query' || c.key === 'mapLocation') ? '' : 'all';
                            if (c.key === 'location') populatePalikas('all');
                            if (c.key === 'mainCategory') { populatePropertyTypes('all'); updateAmenityVisibility('all'); }
                            if (c.key === 'category') updateAmenityVisibility(state.category);
                            if (c.key === 'query') $('#lwSearchInput, #lwKeywordInput').val('');
                            if (c.key === 'mapLocation') $('#lwMapLocationInput').val('');
                            applyListings();
                        }))
                        .appendTo($chipsList);
                });
                $('#lwActiveChips').toggleClass('d-none', chips.length === 0);
            }

            var skelTimer = null;
            var heightTimer = null;
            function triggerSkeleton(callback, delay) {
                clearTimeout(skelTimer);
                clearTimeout(heightTimer);
                var $pane = $('#lwFeedPane');
                var lockedH = $pane.outerHeight();
                if (lockedH > 0) $pane.css('min-height', lockedH + 'px');

                var paneTop = ($pane.offset() ? $pane.offset().top : 120) - 78;
                if ($(window).scrollTop() > paneTop + 80) {
                    window.scrollTo({ top: Math.max(0, paneTop), behavior: 'smooth' });
                }

                $('#lwFeedList').removeClass('is-entering').addClass('d-none');
                $('#lwEmptyState').addClass('d-none');
                $('#lwSkeletonList').toggleClass('is-grid-view', $('#lwFeedList').hasClass('is-grid-view')).removeClass('d-none');
                skelTimer = setTimeout(function () {
                    $('#lwSkeletonList').addClass('d-none');
                    if (callback) callback();
                    var idx = 0;
                    $('#lwFeedList .lw-card:not(.lw-skeleton-card):visible').each(function () {
                        var d = idx < 8 ? idx * 28 : 0;
                        this.style.setProperty('--lw-delay', d + 'ms');
                        idx++;
                    });
                    $('#lwFeedList').removeClass('d-none').addClass('is-entering');
                    heightTimer = setTimeout(function () {
                        $pane.css('min-height', '');
                    }, 300);
                }, delay || 220);
            }

            function matchesMainCategory($c, mainCat) {
                if (!mainCat || mainCat === 'all') return true;
                var cat = ($c.data('category') || '').toString();
                var intents = ($c.data('intent') || '').toString().split(' ');
                var textLower = $c.text().toLowerCase();
                if (mainCat === 'residential') return cat === 'house' || cat === 'apartment' || textLower.indexOf('villa') !== -1 || textLower.indexOf('bungalow') !== -1 || textLower.indexOf('penthouse') !== -1;
                if (mainCat === 'land_cat') return cat === 'land' || textLower.indexOf('plot') !== -1 || textLower.indexOf('aana') !== -1;
                if (mainCat === 'commercial_cat') return cat === 'commercial' || cat === 'office' || cat === 'shop' || intents.indexOf('commercial') !== -1;
                if (mainCat === 'hospitality') return textLower.indexOf('hotel') !== -1 || textLower.indexOf('resort') !== -1 || textLower.indexOf('hostel') !== -1 || textLower.indexOf('homestay') !== -1 || textLower.indexOf('lakeside') !== -1;
                if (mainCat === 'institutional') return textLower.indexOf('school') !== -1 || textLower.indexOf('hospital') !== -1 || textLower.indexOf('clinic') !== -1 || textLower.indexOf('college') !== -1;
                if (mainCat === 'agricultural_cat') return textLower.indexOf('farm') !== -1 || textLower.indexOf('agri') !== -1 || cat === 'land';
                if (mainCat === 'special') return textLower.indexOf('parking') !== -1 || textLower.indexOf('storage') !== -1 || textLower.indexOf('godown') !== -1;
                return true;
            }

            function matchesCategory($c, targetCat) {
                if (targetCat === 'all') return true;
                var intents = ($c.data('intent') || '').toString().split(' ');
                var cat = ($c.data('category') || '').toString();
                var textLower = $c.text().toLowerCase();
                return cat === targetCat ||
                    (targetCat === 'commercial' && (intents.indexOf('commercial') !== -1 || cat === 'office' || cat === 'shop')) ||
                    (targetCat === 'builder_floor' && textLower.indexOf('floor') !== -1) ||
                    (targetCat === 'agricultural' && textLower.indexOf('land') !== -1) ||
                    (targetCat === 'commercial_plot' && cat === 'land' && textLower.indexOf('commercial') !== -1) ||
                    (targetCat === 'subdivision' && cat === 'land') ||
                    textLower.indexOf(targetCat.replace(/_/g, ' ')) !== -1;
            }

            function populatePropertyTypes(mainCat) {
                var $ul = $('#lwPropTypeOptions').empty();
                $ul.append('<li class="lw-select2-option is-selected" data-val="all" role="option">All Property Types</li>');
                var keys = (mainCat && mainCat !== 'all' && CATEGORY_TYPES[mainCat]) ? [mainCat] : Object.keys(CATEGORY_TYPES);
                keys.forEach(function (k) {
                    var grp = CATEGORY_TYPES[k];
                    if (keys.length > 1) {
                        $('<li class="lw-select2-group"></li>').text(grp.label).appendTo($ul);
                    }
                    grp.items.forEach(function (it) {
                        $('<li class="lw-select2-option" role="option"></li>').attr('data-val', it.val).text(it.label).appendTo($ul);
                    });
                });
                state.category = 'all';
                updatePropertyTypeCounts();
            }

            function setOptionCount($opt, cnt) {
                if (!$opt.find('.lw-opt-label').length) {
                    var label = $.trim($opt.text());
                    $opt.html('<span class="lw-opt-label"></span><span class="lw-opt-count">0</span>').find('.lw-opt-label').text(label);
                }
                $opt.find('.lw-opt-count').text(cnt);
            }

            function matchesDistrict($c, distVal) {
                if (!distVal || distVal === 'all') return true;
                return $c.data('location') === distVal || $c.text().toLowerCase().indexOf(distVal) !== -1;
            }

            function matchesPalika($c, palVal) {
                if (!palVal || palVal === 'all') return true;
                var shortName = palVal.replace(' municipality', '').replace(' metropolitan', '').replace(' sub-metropolitan', '').replace(' rural', '').trim();
                return $c.text().toLowerCase().indexOf(shortName) !== -1;
            }

            function matchesAmenity($c, ak) {
                var meta = AMENITY_INDEX[ak];
                if (!meta) return true;
                var cat = ($c.data('category') || '').toString();
                var textLower = $c.text().toLowerCase();
                if (meta.parkCheck && $c.data('parking') === 1) return true;
                if (meta.cats && meta.cats.indexOf(cat) !== -1) return true;
                if (meta.kw) {
                    for (var wi = 0; wi < meta.kw.length; wi++) {
                        if (textLower.indexOf(meta.kw[wi]) !== -1) return true;
                    }
                }
                return false;
            }

            function updatePropertyTypeCounts() {
                var $cards = $('.lw-card:not(.lw-skeleton-card)');
                $('#lwPropTypeOptions .lw-select2-option').each(function () {
                    var $opt = $(this);
                    var val = $opt.data('val');
                    var cnt = 0;
                    $cards.each(function () {
                        if (matchesMainCategory($(this), state.mainCategory) && matchesCategory($(this), val)) cnt++;
                    });
                    setOptionCount($opt, cnt);
                });
            }

            function updateAllFilterCounts() {
                var $cards = $('.lw-card:not(.lw-skeleton-card)');
                $('#lwMainCatOptions .lw-select2-option').each(function () {
                    var $opt = $(this), val = $opt.data('val'), cnt = 0;
                    $cards.each(function () { if (matchesMainCategory($(this), val)) cnt++; });
                    setOptionCount($opt, cnt);
                });
                updatePropertyTypeCounts();
                $('#lwDistrictOptions .lw-select2-option').each(function () {
                    var $opt = $(this), val = $opt.data('val'), cnt = 0;
                    $cards.each(function () { if (matchesDistrict($(this), val)) cnt++; });
                    setOptionCount($opt, cnt);
                });
                $('#lwPalikaOptions .lw-select2-option').each(function () {
                    var $opt = $(this), val = $opt.data('val'), cnt = 0;
                    $cards.each(function () {
                        if (matchesDistrict($(this), state.location) && matchesPalika($(this), val)) cnt++;
                    });
                    setOptionCount($opt, cnt);
                });
                $('#lwAmenityGroups .lw-check-row').each(function () {
                    var $row = $(this);
                    var ak = $row.find('.lw-filter-check').data('check');
                    var cnt = 0;
                    $cards.each(function () { if (matchesAmenity($(this), ak)) cnt++; });
                    $row.find('.lw-amen-count').text(cnt);
                });
            }

            function applyListings(skipSkeleton) {
                syncUI();
                var run = function () {
                    var visibleCount = 0;
                    var qLower = state.query.toLowerCase();
                    var mapCenter = parseMapCenter(state.mapLocation, state.locality);
                    var radKm = Number(state.radius) > 0 ? Number(state.radius) : (state.mapLocation ? 5 : 0);
                    if (mapCenter) {
                        var hubTxt = mapCenter.label + (radKm ? ' • Within ' + radKm + ' km' : '');
                        $('.lw-map-hub-badge span').text(hubTxt);
                    } else {
                        $('.lw-map-hub-badge span').text('Kathmandu Valley • Ring Road Hub');
                    }

                    $('.lw-card:not(.lw-skeleton-card)').each(function () {
                        var $c = $(this);
                        var intents = ($c.data('intent') || '').toString().split(' ');
                        var cat = ($c.data('category') || '').toString();
                        var textLower = $c.text().toLowerCase();
                        var priceNum = Number($c.data('price')) || 0;

                        var okIntent = state.intent === 'all' || intents.indexOf(state.intent) !== -1;
                        var okMainCat = matchesMainCategory($c, state.mainCategory);
                        var okCat = matchesCategory($c, state.category);
                        var okLoc = state.location === 'all' || $c.data('location') === state.location || textLower.indexOf(state.location) !== -1;
                        var okPalika = state.palika === 'all' || textLower.indexOf(state.palika.replace(' municipality', '').replace(' metropolitan', '').replace(' sub-metropolitan', '').replace(' rural', '').trim()) !== -1 || $c.data('location') === state.location;

                        var okLocality = true;
                        if (mapCenter && radKm > 0) {
                            var matchedNear = false;
                            for (var locKey in LOCALITY_COORDS) {
                                if (textLower.indexOf(locKey) !== -1 && haversineKm(mapCenter.coords, LOCALITY_COORDS[locKey]) <= radKm) {
                                    matchedNear = true;
                                    break;
                                }
                            }
                            okLocality = matchedNear || (state.locality !== 'all' && textLower.indexOf(state.locality) !== -1);
                        } else if (state.locality !== 'all') {
                            okLocality = textLower.indexOf(state.locality) !== -1;
                        } else if (state.mapLocation) {
                            okLocality = textLower.indexOf(state.mapLocation.toLowerCase()) !== -1;
                        }
                        var okFurn = state.furnishing === 'all' || $c.data('furnishing') === state.furnishing ||
                            (state.furnishing === 'modular' && textLower.indexOf('kitchen') !== -1) ||
                            (state.furnishing === 'bareshell' && $c.data('furnishing') === 'unfurnished');

                        var okBudget = (!state.minBudget || priceNum >= Number(state.minBudget)) && (!state.maxBudget || priceNum <= Number(state.maxBudget));
                        var okSize = true;
                        if (state.minSize || state.maxSize) {
                            var sqMatch = textLower.match(/([\d,]+)\s*sq\.ft/);
                            var sqVal = sqMatch ? parseInt(sqMatch[1].replace(/,/g, ''), 10) : 0;
                            if (state.minSize && sqVal < Number(state.minSize)) okSize = false;
                            if (state.maxSize && sqVal > Number(state.maxSize)) okSize = false;
                        }

                        var okRooms = state.rooms === 'all';
                        if (!okRooms) {
                            var rmMatch = textLower.match(/(\d+(?:\.\d+)?)\s*(bhk|rooms?|shutters?)/);
                            var rmNum = rmMatch ? parseFloat(rmMatch[1]) : 0;
                            var rVal = state.rooms.toString().trim();
                            if (rVal === 'studio') {
                                okRooms = textLower.indexOf('studio') !== -1 || rmNum === 1;
                            } else if (/^(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)$/.test(rVal)) {
                                var rParts = rVal.split('-');
                                okRooms = rmNum >= parseFloat(rParts[0]) && rmNum <= parseFloat(rParts[1]);
                            } else if (/^(\d+(?:\.\d+)?)\+$/.test(rVal)) {
                                okRooms = rmNum >= parseFloat(rVal);
                            } else {
                                var targetRm = parseFloat(rVal);
                                okRooms = !isNaN(targetRm) && (Math.floor(rmNum) === Math.floor(targetRm) || rmNum === targetRm);
                            }
                        }

                        var okCommute = state.commute === 'all' ||
                            (state.commute === 'transit' && (textLower.indexOf('ring road') !== -1 || textLower.indexOf('highway') !== -1 || textLower.indexOf('main road') !== -1)) ||
                            (state.commute === 'ringroad' && textLower.indexOf('ring road') !== -1) ||
                            (state.commute === '15min' && (textLower.indexOf('kathmandu') !== -1 || textLower.indexOf('lalitpur') !== -1)) ||
                            (state.commute === 'nearme' && textLower.indexOf('kathmandu') !== -1) ||
                            (state.commute === 'highway' && (textLower.indexOf('highway') !== -1 || textLower.indexOf('main road') !== -1)) ||
                            (state.commute === 'airport' && (textLower.indexOf('baneshwor') !== -1 || textLower.indexOf('koteshwor') !== -1 || textLower.indexOf('sinamangal') !== -1 || textLower.indexOf('airport') !== -1)) ||
                            (state.commute === 'walkable' && (textLower.indexOf('market') !== -1 || textLower.indexOf('school') !== -1 || textLower.indexOf('main road') !== -1));
                        var okAmenities = true;
                        if (state.amenities) {
                            for (var ak in state.amenities) {
                                if (state.amenities[ak] && !matchesAmenity($c, ak)) { okAmenities = false; break; }
                            }
                        }

                        var okQuery = true;
                        if (qLower) {
                            if (textLower.indexOf(qLower) !== -1) {
                                okQuery = true;
                            } else {
                                var stopWords = ['with', 'near', 'the', 'and', 'for', 'in', 'of', 'a', 'an', 'home', 'house'];
                                var qClean = qLower.replace(/ring road/g, 'ringroad').replace(/no owner/g, 'noowner');
                                var tokens = qClean.split(/\s+/).filter(function (w) { return w && stopWords.indexOf(w) === -1; });
                                okQuery = tokens.length > 0 && tokens.every(function (tok) {
                                    if (tok.indexOf('balcon') !== -1) return textLower.indexOf('balcon') !== -1 || textLower.indexOf('terrace') !== -1 || cat === 'apartment' || cat === 'house';
                                    if (tok.indexOf('shutter') !== -1) return textLower.indexOf('shutter') !== -1 || cat === 'shop';
                                    if (tok === 'ringroad') return textLower.indexOf('ring road') !== -1 || textLower.indexOf('highway') !== -1 || textLower.indexOf('main road') !== -1;
                                    if (tok === 'noowner') return textLower.indexOf('independent') !== -1 || textLower.indexOf('0% brokerage') !== -1 || textLower.indexOf('bungalow') !== -1;
                                    if (tok.indexOf('park') !== -1) return $c.data('parking') === 1 || textLower.indexOf('parking') !== -1;
                                    return textLower.indexOf(tok) !== -1;
                                });
                            }
                        }

                        var okExtraSpecs =
                            (state.facing === 'all' || textLower.indexOf(state.facing.replace('_', '-')) !== -1 || textLower.indexOf(state.facing.replace('_', ' ')) !== -1) &&
                            (state.roadType === 'all' || textLower.indexOf(state.roadType.replace('_', ' ')) !== -1 || (state.roadType === 'pitched' && textLower.indexOf('blacktop') !== -1)) &&
                            (state.possession === 'all' || textLower.indexOf(state.possession.replace('_', ' ')) !== -1 || (state.possession === 'immediate' && textLower.indexOf('ready') !== -1)) &&
                            (state.water === 'all' || textLower.indexOf(state.water.replace('_', ' ')) !== -1 || (state.water === 'municipal_reserve' && textLower.indexOf('water') !== -1)) &&
                            (state.ownership === 'all' || (state.ownership === 'individual' && (textLower.indexOf('lalpurja') !== -1 || textLower.indexOf('clear title') !== -1)) || textLower.indexOf(state.ownership) !== -1) &&
                            (state.structure === 'all' || textLower.indexOf(state.structure.replace('_', ' ')) !== -1 || (state.structure === 'rcc_pillar' && textLower.indexOf('rcc') !== -1));

                        if (okIntent && okMainCat && okCat && okLoc && okPalika && okLocality && okFurn && okBudget && okSize && okRooms && okCommute && okExtraSpecs && okAmenities && okQuery) {
                            $c.show();
                            visibleCount++;
                        } else {
                            $c.hide();
                        }
                    });
                    $('#lwResultsCount').text(visibleCount);
                    $('#lwMobCount').text(visibleCount + (visibleCount === 1 ? ' item' : ' items'));
                    $('#lwEmptyState').toggleClass('d-none', visibleCount > 0);
                };
                if (skipSkeleton) run();
                else triggerSkeleton(run, 260);
            }

            $('.lw-intent-btn').on('click', function () {
                state.intent = $(this).data('intent');
                applyListings();
            });

            $('.lw-segment-tab').on('click', function () {
                var seg = $(this).data('segment');
                state.segment = (state.segment === seg) ? 'all' : seg;
                applyListings();
            });

            $('.lw-quick-chip').on('click', function () {
                var k = $(this).data('quick');
                state[k] = !state[k];
                $(this).toggleClass('is-active', state[k]).attr('aria-pressed', state[k] ? 'true' : 'false');
                applyListings();
            });

            $('#lwSearchForm').on('submit', function (e) {
                e.preventDefault();
                state.query = $.trim($('#lwSearchInput').val());
                applyListings();
            });

            $('#lwSortSelect').on('change', function () {
                var mode = $(this).val();
                triggerSkeleton(function () {
                    var $list = $('#lwFeedList');
                    var $cards = $list.children('.lw-card').get();
                    $cards.sort(function (a, b) {
                        var pa = Number($(a).data('price')) || 0;
                        var pb = Number($(b).data('price')) || 0;
                        if (mode === 'price-asc') return pa - pb;
                        if (mode === 'price-desc') return pb - pa;
                        return 0;
                    });
                    $.each($cards, function (_, card) { $list.append(card); });
                }, 220);
            });

            $('.lw-view-btn').on('click', function () {
                var view = $(this).data('view');
                $('.lw-view-btn').removeClass('is-active');
                $(this).addClass('is-active');
                $('#lwFeedList, #lwSkeletonList').toggleClass('is-grid-view', view === 'grid');
            });

            $('#lwMapToggleBtn').on('click', function () {
                var active = $(this).hasClass('is-active');
                $(this).toggleClass('is-active', !active).attr('aria-pressed', !active ? 'true' : 'false');
                $('#lwMapPane').toggleClass('d-none', active);
                $('#lwSplitGrid').toggleClass('no-map', active);
                $('#lwSidebarOpenMapBtn span').text(active ? 'Open Map' : 'Hide Map');
            });
            $('#lwSidebarOpenMapBtn, #lwExploreMapCard .lw-emc-preview').on('click', function () {
                $('#lwMapToggleBtn').trigger('click');
            });

            function selectMapPin(idx) {
                var item = mapPreviewData[idx];
                if (!item) return;
                $('.lw-map-pin').removeClass('is-active').filter('[data-pin="' + idx + '"]').addClass('is-active');
                $('#lwPreviewImg').attr('src', item.img);
                $('#lwPreviewTitle').text(item.title);
                $('#lwPreviewPrice').text(item.price);
                $('#lwPreviewMeta').text(item.meta);
            }

            $('.lw-map-pin, .lw-map-pin-link').on('click', function () {
                if ($(this).hasClass('lw-map-pin-link') && $('#lwMapPane').hasClass('d-none')) {
                    $('#lwMapToggleBtn').addClass('is-active').attr('aria-pressed', 'true');
                    $('#lwMapPane').removeClass('d-none');
                    $('#lwSplitGrid').removeClass('no-map');
                }
                selectMapPin(Number($(this).data('pin')));
            });

            $('.lw-fav-btn').not('.property-fav-btn').on('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                if (typeof window.gnToggleFavorite === 'function') {
                    window.gnToggleFavorite($(this));
                }
            });

            $('#lwAllFiltersBtn, .open-lw-drawer').on('click', function () {
                $('#lwFiltersDrawer').addClass('is-open');
            });
            $('#close-lw-drawer, #lwCloseDrawerBtn, #lwDrawerApplyBtn').on('click', function () {
                $('#lwFiltersDrawer').removeClass('is-open');
            });
            $('.lw-drawer-chips').on('click', '.lw-dchip', function () {
                var group = $(this).closest('.lw-drawer-chips').data('group');
                state[group] = $(this).data('val');
                applyListings();
            });
            function renderAmenityGroups() {
                var $root = $('#lwAmenityGroups').empty();
                AMENITY_GROUPS.forEach(function (grp) {
                    var $det = $('<details class="lw-amen-cat"></details>').attr('data-for', grp.forTypes);
                    if (grp.open) $det.attr('open', 'open');
                    $('<summary></summary>').text(grp.title).appendTo($det);
                    var $list = $('<div class="lw-drawer-checks"></div>').appendTo($det);
                    grp.items.forEach(function (it) {
                        var $row = $('<label class="lw-check-row"></label>');
                        if (it.forTypes) $row.attr('data-for', it.forTypes);
                        if (it.excludeCats) $row.attr('data-exclude', it.excludeCats.join(','));
                        var $left = $('<span class="lw-amen-left"></span>').appendTo($row);
                        $('<input type="checkbox" class="lw-filter-check">').attr('data-check', it.key).appendTo($left);
                        $('<span></span>').text(it.label).appendTo($left);
                        $('<span class="lw-amen-count">0</span>').appendTo($row);
                        $row.appendTo($list);
                    });
                    $root.append($det);
                });
            }

            function getPropertyFamily(catVal) {
                if (catVal && catVal !== 'all') {
                    if (['land', 'commercial_plot', 'mixed_land', 'dev_land', 'inst_land', 'land_house', 'land_structure', 'hill_land', 'river_land', 'subdivision', 'agricultural', 'industrial'].indexOf(catVal) !== -1) return 'land';
                    if (['commercial', 'office', 'shop', 'showroom', 'shopping_complex', 'business_centre', 'coworking', 'bank_space', 'restaurant_space', 'warehouse', 'cold_storage', 'factory', 'workshop', 'petrol_pump'].indexOf(catVal) !== -1) return 'commercial';
                    return 'residential';
                }
                if (state.mainCategory === 'land_cat' || state.mainCategory === 'agricultural_cat') return 'land';
                if (state.mainCategory === 'commercial_cat' || state.mainCategory === 'institutional' || state.mainCategory === 'special') return 'commercial';
                if (state.mainCategory === 'residential' || state.mainCategory === 'hospitality') return 'residential';
                return 'all';
            }

            function updateAmenityVisibility(catVal) {
                var fam = getPropertyFamily(catVal);
                $('#lwAmenityGroups .lw-amen-cat').each(function () {
                    var ft = $(this).data('for');
                    var show = fam === 'all' || ft === 'all' ||
                        (ft === 'building' && fam !== 'land') ||
                        (ft === 'residential' && fam === 'residential') ||
                        (ft === 'land' && fam === 'land');
                    $(this).toggle(show);
                });
                $('#lwAmenityGroups .lw-check-row').each(function () {
                    var rFor = $(this).data('for');
                    var ex = ($(this).data('exclude') || '').toString().split(',');
                    var okFor = !rFor || fam === 'all' || rFor === fam;
                    var okEx = ex.indexOf(catVal) === -1;
                    $(this).toggle(okFor && okEx);
                });
            }

            renderAmenityGroups();
            $('#lwAmenityGroups').on('change', '.lw-filter-check', function () {
                var k = $(this).data('check');
                if ($(this).is(':checked')) state.amenities[k] = true;
                else delete state.amenities[k];
                applyListings();
            });
            $('.lw-filter-check').off('change').on('change', function () {
                var k = $(this).data('check');
                if ($(this).is(':checked')) state.amenities[k] = true;
                else delete state.amenities[k];
                applyListings();
            });
            function formatRsShort(val) {
                var n = Number(val);
                if (!val || isNaN(n) || n <= 0) return '';
                if (n >= 10000000) return 'Rs. ' + (n / 10000000).toFixed(n % 10000000 === 0 ? 0 : 2).replace(/\.?0+$/, '') + ' Cr';
                if (n >= 100000) return 'Rs. ' + (n / 100000).toFixed(n % 100000 === 0 ? 0 : 2).replace(/\.?0+$/, '') + ' Lakh';
                return 'Rs. ' + Math.round(n).toLocaleString('en-IN');
            }
            function updateBudgetHint() {
                var $hint = $('#lwBudgetHint');
                if (!$hint.length) return;
                var parts = [];
                var minTxt = formatRsShort(state.minBudget);
                var maxTxt = formatRsShort(state.maxBudget);
                if (minTxt) parts.push('Min: ' + minTxt);
                if (maxTxt) parts.push('Max: ' + maxTxt);
                $hint.text(parts.join('  ·  '));
            }
            var budgetTimer = null;
            $('#lwMinBudget, #lwMaxBudget').on('input change', function () {
                var minV = $.trim($('#lwMinBudget').val());
                var maxV = $.trim($('#lwMaxBudget').val());
                state.minBudget = minV !== '' && !isNaN(Number(minV)) && Number(minV) >= 0 ? minV : '';
                state.maxBudget = maxV !== '' && !isNaN(Number(maxV)) && Number(maxV) >= 0 ? maxV : '';
                updateBudgetHint();
                clearTimeout(budgetTimer);
                budgetTimer = setTimeout(applyListings, 180);
            });
            updateBudgetHint();
            $('#lwMinSize, #lwMaxSize').on('input', function () {
                state.minSize = $('#lwMinSize').val();
                state.maxSize = $('#lwMaxSize').val();
                applyListings();
            });
            $('#lwPropTypeTrigger').on('click', function (e) {
                e.stopPropagation();
                var $wrap = $('#lwPropertyTypeSelect2');
                var opening = !$wrap.hasClass('is-open');
                $wrap.toggleClass('is-open', opening);
                $('#lwPropTypeDropdown').toggleClass('d-none', !opening);
                $(this).attr('aria-expanded', opening ? 'true' : 'false');
                if (opening) {
                    $('#lwPropTypeSearch').val('').trigger('input');
                    setTimeout(function () { $('#lwPropTypeSearch').focus(); }, 10);
                }
            });
            $('#lwPropTypeSearch').on('click', function (e) {
                e.stopPropagation();
            }).on('input', function () {
                var term = $(this).val().toLowerCase();
                $('#lwPropTypeOptions .lw-select2-option').each(function () {
                    $(this).toggle($(this).text().toLowerCase().indexOf(term) !== -1);
                });
            }).on('keydown', function (e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    $('#lwPropTypeOptions .lw-select2-option:visible').first().trigger('click');
                } else if (e.key === 'Escape') {
                    $('#lwPropertyTypeSelect2').removeClass('is-open');
                    $('#lwPropTypeDropdown').addClass('d-none');
                    $('#lwPropTypeTrigger').attr('aria-expanded', 'false').focus();
                }
            });
            $('#lwPropTypeOptions').on('click', '.lw-select2-option', function () {
                state.category = $(this).data('val');
                $('#lwPropertyTypeSelect2').removeClass('is-open');
                $('#lwPropTypeDropdown').addClass('d-none');
                $('#lwPropTypeTrigger').attr('aria-expanded', 'false');
                updateAmenityVisibility(state.category);
                applyListings();
            });
            $(document).on('click', function (e) {
                if (!$(e.target).closest('#lwPropertyTypeSelect2').length) {
                    $('#lwPropertyTypeSelect2').removeClass('is-open');
                    $('#lwPropTypeDropdown').addClass('d-none');
                    $('#lwPropTypeTrigger').attr('aria-expanded', 'false');
                }
            });

            $('#lwRoomsTrigger').on('click', function (e) {
                e.stopPropagation();
                var $wrap = $('#lwRoomsSelect2');
                var opening = !$wrap.hasClass('is-open');
                $wrap.toggleClass('is-open', opening);
                $('#lwRoomsDropdown').toggleClass('d-none', !opening);
                $(this).attr('aria-expanded', opening ? 'true' : 'false');
                if (opening) {
                    $('#lwRoomsSearch').val('').trigger('input');
                    setTimeout(function () { $('#lwRoomsSearch').focus(); }, 10);
                }
            });
            $('#lwRoomsSearch').on('click', function (e) {
                e.stopPropagation();
            }).on('input', function () {
                var term = $.trim($(this).val().toLowerCase());
                $('#lwRoomsCustomOpt').remove();
                $('#lwRoomsOptions .lw-select2-option').each(function () {
                    $(this).toggle($(this).text().toLowerCase().indexOf(term) !== -1);
                });
                if (term && /^\d+(\.\d+)?(\s*-\s*\d+(\.\d+)?|\+)?$/.test(term)) {
                    var cleanVal = term.replace(/\s+/g, '');
                    var exists = $('#lwRoomsOptions .lw-select2-option[data-val="' + cleanVal + '"]').length > 0;
                    if (!exists) {
                        $('<li class="lw-select2-option" id="lwRoomsCustomOpt" role="option"></li>')
                            .attr('data-val', cleanVal)
                            .text('Use custom: ' + cleanVal + ' BHK')
                            .prependTo('#lwRoomsOptions');
                    }
                }
            }).on('keydown', function (e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    var $first = $('#lwRoomsOptions .lw-select2-option:visible').first();
                    if ($first.length) $first.trigger('click');
                } else if (e.key === 'Escape') {
                    $('#lwRoomsSelect2').removeClass('is-open');
                    $('#lwRoomsDropdown').addClass('d-none');
                    $('#lwRoomsTrigger').attr('aria-expanded', 'false').focus();
                }
            });
            $('#lwRoomsOptions').on('click', '.lw-select2-option', function () {
                state.rooms = $(this).data('val').toString();
                $('#lwRoomsSelect2').removeClass('is-open');
                $('#lwRoomsDropdown').addClass('d-none');
                $('#lwRoomsTrigger').attr('aria-expanded', 'false');
                applyListings();
            });
            $(document).on('click', function (e) {
                if (!$(e.target).closest('#lwRoomsSelect2').length) {
                    $('#lwRoomsSelect2').removeClass('is-open');
                    $('#lwRoomsDropdown').addClass('d-none');
                    $('#lwRoomsTrigger').attr('aria-expanded', 'false');
                }
            });

            function populatePalikas(districtKey) {
                var list = DISTRICT_PALIKAS[districtKey] || DISTRICT_PALIKAS['all'];
                var $ul = $('#lwPalikaOptions').empty();
                $ul.append('<li class="lw-select2-option is-selected" data-val="all" role="option">All Palikas</li>');
                list.forEach(function (name) {
                    $('<li class="lw-select2-option" role="option"></li>').attr('data-val', name.toLowerCase()).text(name).appendTo($ul);
                });
                state.palika = 'all';
                updateAllFilterCounts();
            }

            function initSelect2(wrapSel, triggerSel, dropSel, searchSel, optsSel, onChoose) {
                $(triggerSel).on('click', function (e) {
                    e.stopPropagation();
                    var $wrap = $(wrapSel);
                    var opening = !$wrap.hasClass('is-open');
                    $('.lw-select2').not($wrap).removeClass('is-open').find('.lw-select2-dropdown').addClass('d-none');
                    $wrap.toggleClass('is-open', opening);
                    $(dropSel).toggleClass('d-none', !opening);
                    $(this).attr('aria-expanded', opening ? 'true' : 'false');
                    if (opening) {
                        $(searchSel).val('').trigger('input');
                        setTimeout(function () { $(searchSel).focus(); }, 10);
                    }
                });
                $(searchSel).on('click', function (e) {
                    e.stopPropagation();
                }).on('input', function () {
                    var term = $(this).val().toLowerCase();
                    $(optsSel + ' .lw-select2-option').each(function () {
                        $(this).toggle($(this).text().toLowerCase().indexOf(term) !== -1);
                    });
                }).on('keydown', function (e) {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        $(optsSel + ' .lw-select2-option:visible').first().trigger('click');
                    } else if (e.key === 'Escape') {
                        $(wrapSel).removeClass('is-open');
                        $(dropSel).addClass('d-none');
                        $(triggerSel).attr('aria-expanded', 'false').focus();
                    }
                });
                $(optsSel).on('click', '.lw-select2-option', function () {
                    var val = $(this).data('val').toString();
                    $(wrapSel).removeClass('is-open');
                    $(dropSel).addClass('d-none');
                    $(triggerSel).attr('aria-expanded', 'false');
                    onChoose(val);
                });
                $(document).on('click', function (e) {
                    if (!$(e.target).closest(wrapSel).length) {
                        $(wrapSel).removeClass('is-open');
                        $(dropSel).addClass('d-none');
                        $(triggerSel).attr('aria-expanded', 'false');
                    }
                });
            }

            populatePropertyTypes('all');
            populatePalikas('all');
            initSelect2('#lwMainCategorySelect2', '#lwMainCatTrigger', '#lwMainCatDropdown', '#lwMainCatSearch', '#lwMainCatOptions', function (val) {
                state.mainCategory = val;
                populatePropertyTypes(val);
                updateAmenityVisibility(state.category);
                applyListings();
            });
            initSelect2('#lwDistrictSelect2', '#lwDistrictTrigger', '#lwDistrictDropdown', '#lwDistrictSearch', '#lwDistrictOptions', function (val) {
                state.location = val;
                populatePalikas(val);
                applyListings();
            });
            initSelect2('#lwPalikaSelect2', '#lwPalikaTrigger', '#lwPalikaDropdown', '#lwPalikaSearch', '#lwPalikaOptions', function (val) {
                state.palika = val;
                applyListings();
            });
            initSelect2('#lwLocalitySelect2', '#lwLocalityTrigger', '#lwLocalityDropdown', '#lwLocalitySearch', '#lwLocalityOptions', function (val) {
                state.locality = val;
                applyListings();
            });
            initSelect2('#lwFurnishingSelect2', '#lwFurnishingTrigger', '#lwFurnishingDropdown', '#lwFurnishingSearch', '#lwFurnishingOptions', function (val) {
                state.furnishing = val;
                applyListings();
            });
            initSelect2('#lwCommuteSelect2', '#lwCommuteTrigger', '#lwCommuteDropdown', '#lwCommuteSearch', '#lwCommuteOptions', function (val) {
                state.commute = val;
                applyListings();
            });
            initSelect2('#lwFacingSelect2', '#lwFacingTrigger', '#lwFacingDropdown', '#lwFacingSearch', '#lwFacingOptions', function (val) {
                state.facing = val;
                applyListings();
            });
            initSelect2('#lwRoadTypeSelect2', '#lwRoadTypeTrigger', '#lwRoadTypeDropdown', '#lwRoadTypeSearch', '#lwRoadTypeOptions', function (val) {
                state.roadType = val;
                applyListings();
            });
            initSelect2('#lwPossessionSelect2', '#lwPossessionTrigger', '#lwPossessionDropdown', '#lwPossessionSearch', '#lwPossessionOptions', function (val) {
                state.possession = val;
                applyListings();
            });
            initSelect2('#lwWaterSelect2', '#lwWaterTrigger', '#lwWaterDropdown', '#lwWaterSearch', '#lwWaterOptions', function (val) {
                state.water = val;
                applyListings();
            });
            initSelect2('#lwOwnershipSelect2', '#lwOwnershipTrigger', '#lwOwnershipDropdown', '#lwOwnershipSearch', '#lwOwnershipOptions', function (val) {
                state.ownership = val;
                applyListings();
            });
            initSelect2('#lwStructureSelect2', '#lwStructureTrigger', '#lwStructureDropdown', '#lwStructureSearch', '#lwStructureOptions', function (val) {
                state.structure = val;
                applyListings();
            });
            $('#lwSizeUnit').on('change', function () {
                state.sizeUnit = $(this).val() || 'sqft';
                applyListings();
            });

            var radTimer = null;
            $('#lwRadiusSlider').on('input', function () {
                var v = Number($(this).val());
                $('#lwRadiusVal').text(v > 0 ? v + ' km' : 'Exact');
                clearTimeout(radTimer);
                radTimer = setTimeout(function () {
                    state.radius = v;
                    applyListings();
                }, 180);
            });

            $('#lwAmenitySearch').on('input', function () {
                var term = $.trim($(this).val().toLowerCase());
                updateAmenityVisibility(state.category);
                if (!term) return;
                $('#lwAmenityGroups .lw-amen-cat:visible').each(function () {
                    var $cat = $(this);
                    var anyMatch = false;
                    $cat.find('.lw-check-row:visible').each(function () {
                        var match = $(this).text().toLowerCase().indexOf(term) !== -1;
                        $(this).toggle(match);
                        if (match) anyMatch = true;
                    });
                    if (anyMatch) $cat.attr('open', 'open');
                    else $cat.hide();
                });
            });

            var mapTimer = null;
            $('#lwMapLocationInput').on('input', function () {
                clearTimeout(mapTimer);
                var val = $.trim($(this).val());
                mapTimer = setTimeout(function () {
                    state.mapLocation = val;
                    if (val && Number(state.radius) === 0) state.radius = 3;
                    applyListings();
                }, 320);
            });
            $('#lwFocusMapBtn').on('click', function () {
                if ($('#lwMapPane').hasClass('d-none')) {
                    $('#lwMapToggleBtn').addClass('is-active').attr('aria-pressed', 'true');
                    $('#lwMapPane').removeClass('d-none');
                    $('#lwSplitGrid').removeClass('no-map');
                }
                state.mapLocation = $.trim($('#lwMapLocationInput').val());
                if (state.mapLocation && Number(state.radius) === 0) state.radius = 3;
                applyListings();
            });

            function runAskAiSearch(raw) {
                var q = $.trim(raw);
                if (!q) { state.query = ''; applyListings(); return; }
                var lower = q.toLowerCase();
                if (/\brent\b|\bfor rent\b/.test(lower)) state.intent = 'rent';
                else if (/\bbuy\b|\bsale\b|\bfor sale\b/.test(lower)) state.intent = 'sale';

                var bhkMatch = lower.match(/(\d+(?:\.\d+)?)\s*bhk/);
                if (bhkMatch) state.rooms = bhkMatch[1];

                for (var locKey in LOCALITY_COORDS) {
                    if (lower.indexOf(locKey) !== -1) { state.locality = locKey; break; }
                }

                var underMatch = lower.match(/under\s*(?:rs\.?\s*)?(\d+(?:\.\d+)?)\s*(cr|crore|lakh|l|k)?/);
                if (underMatch) {
                    var num = parseFloat(underMatch[1]);
                    var unit = underMatch[2] || '';
                    if (unit.indexOf('cr') === 0) num *= 10000000;
                    else if (unit === 'lakh' || unit === 'l') num *= 100000;
                    else if (unit === 'k') num *= 1000;
                    state.maxBudget = String(Math.round(num));
                }

                if (lower.indexOf('balcon') !== -1) state.amenities.balcony = true;
                if (lower.indexOf('shutter') !== -1) state.amenities.shutter = true;
                if (lower.indexOf('ring road') !== -1) state.amenities.ringroad = true;
                if (lower.indexOf('no owner') !== -1) state.amenities.noowner = true;
                if (lower.indexOf('parking') !== -1) state.amenities.parking = true;
                if (lower.indexOf('furnished') !== -1 && lower.indexOf('unfurnished') === -1) state.furnishing = 'furnished';

                state.query = (bhkMatch || underMatch) ? '' : q;
                applyListings();
            }

            var kwTimer = null;
            $('#lwKeywordInput').on('input', function () {
                var val = $.trim($(this).val());
                $('#lwAiClearBtn').toggleClass('d-none', !val);
                clearTimeout(kwTimer);
                kwTimer = setTimeout(function () {
                    state.query = val;
                    applyListings();
                }, 300);
            }).on('keydown', function (e) {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    clearTimeout(kwTimer);
                    runAskAiSearch($(this).val());
                }
            });
            $('#lwAiClearBtn').on('click', function () {
                $('#lwKeywordInput').val('').focus();
                $(this).addClass('d-none');
                state.query = '';
                applyListings();
            });
            $('#lwAskAiBtn').on('click', function () {
                clearTimeout(kwTimer);
                var q = $.trim($('#lwKeywordInput').val());
                runAskAiSearch(q);
                if (window.openGharAiModal) window.openGharAiModal(q);
            });

            (function initAiPlaceholderTyper() {
                var $aiInput = $('#lwKeywordInput');
                if (!$aiInput.length) return;
                var prompts = [
                    '3 BHK home with balcony near ring road...',
                    'Apartment for rent in Jhamsikhel under 60k...',
                    'Independent bungalow with parking in Bhaisepati...',
                    'Commercial shutter on main road in Pokhara...',
                    'Residential plot in Budhanilkantha with 20ft road...',
                    'No owner flat with modular kitchen in Lalitpur...'
                ];
                var pIdx = 0, cIdx = 0, deleting = false, timer = null;
                function tick() {
                    if ($aiInput.is(':focus') || $.trim($aiInput.val()).length > 0) {
                        timer = setTimeout(tick, 400);
                        return;
                    }
                    var current = prompts[pIdx];
                    if (!deleting) {
                        cIdx++;
                        $aiInput.attr('placeholder', current.slice(0, cIdx));
                        if (cIdx >= current.length) {
                            deleting = true;
                            timer = setTimeout(tick, 1600);
                        } else {
                            timer = setTimeout(tick, 52);
                        }
                    } else {
                        cIdx--;
                        $aiInput.attr('placeholder', current.slice(0, Math.max(0, cIdx)) || 'Ask anything...');
                        if (cIdx <= 0) {
                            deleting = false;
                            pIdx = (pIdx + 1) % prompts.length;
                            timer = setTimeout(tick, 350);
                        } else {
                            timer = setTimeout(tick, 26);
                        }
                    }
                }
                tick();
            })();
            $('#lwZoneSearch, #lwLocalitySearch').on('input', function () {
                var term = $(this).val().toLowerCase();
                $(this).next('.lw-filterable-list').find('.lw-dchip').each(function () {
                    var val = $(this).data('val');
                    if (val === 'all' || $(this).text().toLowerCase().indexOf(term) !== -1) $(this).show();
                    else $(this).hide();
                });
            });

            var SAVED_KEY = 'gn_saved_filters_v1';
            function getSavedFilters() {
                try { return JSON.parse(localStorage.getItem(SAVED_KEY) || '[]'); }
                catch (e) { return []; }
            }
            function renderSavedFilters() {
                var list = getSavedFilters();
                var $wrap = $('#lwSavedFiltersList').empty();
                $('#lwSavedFiltersSection').toggleClass('d-none', !list.length);
                if (!list.length) return;
                list.forEach(function (item, idx) {
                    var $chip = $('<span class="lw-saved-chip"></span>');
                    $('<button type="button" class="lw-saved-chip-apply"></button>').text(item.name).on('click', function () {
                        state = $.extend({}, state, item.state);
                        applyListings();
                    }).appendTo($chip);
                    $('<button type="button" class="lw-saved-chip-del" aria-label="Delete saved filter">&times;</button>').on('click', function () {
                        var next = getSavedFilters();
                        next.splice(idx, 1);
                        localStorage.setItem(SAVED_KEY, JSON.stringify(next));
                        renderSavedFilters();
                    }).appendTo($chip);
                    $wrap.append($chip);
                });
            }
            $('#lwSaveFilterBtn').on('click', function () {
                var $btn = $(this);
                var list = getSavedFilters();
                var autoName = [
                    state.intent !== 'all' ? state.intent.toUpperCase() : 'All',
                    state.category !== 'all' ? state.category : 'Properties',
                    state.location !== 'all' ? state.location : ''
                ].filter(Boolean).join(' • ');
                list.unshift({ name: autoName, state: $.extend({}, state) });
                if (list.length > 8) list = list.slice(0, 8);
                localStorage.setItem(SAVED_KEY, JSON.stringify(list));
                renderSavedFilters();
                $btn.text('Saved!');
                setTimeout(function () { $btn.text('Save filter'); }, 1500);
            });

            function resetAllListings() {
                state = { intent: 'all', mainCategory: 'all', category: 'all', location: 'all', palika: 'all', locality: 'all', radius: 0, mapLocation: '', furnishing: 'all', rooms: 'all', commute: 'all', facing: 'all', roadType: 'all', possession: 'all', water: 'all', ownership: 'all', structure: 'all', sizeUnit: 'sqft', minBudget: '', maxBudget: '', minSize: '', maxSize: '', query: '', amenities: {} };
                populatePropertyTypes('all');
                populatePalikas('all');
                updateAmenityVisibility('all');
                $('#lwKeywordInput, #lwMapLocationInput, #lwAmenitySearch').val('');
                applyListings();
            }

            $('#lwResetAllBtn, #lwEmptyResetBtn, #lwDrawerResetBtn').on('click', resetAllListings);

            // Make entire listing card clickable (excluding buttons/links inside)
            $('#lwFeedList').on('click', '.lw-card:not(.lw-skeleton-card)', function (e) {
                if ($(e.target).closest('a, button').length) return;
                var href = $(this).find('.property-detail-link').attr('href');
                if (href) {
                    if (typeof window.showGnLoader === 'function') window.showGnLoader();
                    window.location.href = href;
                }
            });

            // Add tiny category + short posting time row & full icon + count specs (Rooms, Baths, Area, Parking, Road, Facing)
            var lwCatLabels = {
                house: 'House',
                apartment: 'Apartment',
                land: 'Land',
                office: 'Office',
                commercial: 'Commercial',
                shop: 'Shop'
            };
            $('#lwFeedList .lw-card:not(.lw-skeleton-card)').each(function () {
                var $card = $(this);
                if ($card.find('.lw-icon-specs').length) return;

                // Category + tiny posting time row
                var catKey = String($card.data('category') || '').toLowerCase();
                var catLabel = lwCatLabels[catKey] || (catKey ? catKey.charAt(0).toUpperCase() + catKey.slice(1) : 'Property');
                var rawAgo = $.trim($card.find('.property-meta').text());
                var shortAgo = typeof formatShortTime === 'function' ? formatShortTime(rawAgo) : rawAgo;
                if (!$card.find('.lw-cat-time-row').length) {
                    var $ctRow = $('<div class="lw-cat-time-row"></div>')
                        .append($('<span class="lw-cat-label"></span>').text(catLabel))
                        .append(shortAgo ? $('<span class="lw-time-tiny"></span>').text(shortAgo) : '');
                    $card.find('.lw-card-top').before($ctRow);
                }

                // Clean location line with pin icon (ensures mobile always shows location instead of truncated subtitle)
                if (!$card.find('.lw-card-loc').length) {
                    var subRaw = $.trim($card.find('.lw-card-sub').clone().find('button').remove().end().text());
                    var inIdx = subRaw.toLowerCase().lastIndexOf(' in ');
                    var locText = inIdx !== -1 ? $.trim(subRaw.slice(inIdx + 4)) : subRaw;
                    if (locText) {
                        var $locEl = $('<p class="lw-card-loc"><i class="fas fa-map-marker-alt"></i> </p>').append(document.createTextNode(locText));
                        $card.find('.lw-card-sub').after($locEl);
                    }
                }

                // Highlighted icon + count specs (up to 6)
                var specs = [];
                var fullText = $card.find('.lw-spec-grid').text() + ' ' + $card.find('.lw-prox-tag').text();

                var bedMatch = fullText.match(/(\d+(?:\.\d+)?)\s*(BHK|Rooms?|Shutters?|Bedrooms?)/i);
                if (bedMatch) specs.push({ icon: 'fas fa-bed', label: bedMatch[1] + ' ' + bedMatch[2].replace(/s$/i, '') + (bedMatch[1] === '1' || /bhk/i.test(bedMatch[2]) ? '' : 's') });

                var bathMatch = fullText.match(/(\d+)\s*Baths?/i);
                if (bathMatch) specs.push({ icon: 'fas fa-bath', label: bathMatch[1] + (bathMatch[1] === '1' ? ' Bath' : ' Baths') });

                var areaMatch = fullText.match(/([\d,.]+\s*(?:Sq\.?\s*Ft\.?|Aana|Ropani))/i);
                if (areaMatch) specs.push({ icon: 'fas fa-vector-square', label: areaMatch[1].replace(/\s+/g, ' ').replace(/Sq\.?\s*Ft\.?/i, 'sq.ft') });

                var parkMatch = fullText.match(/(\d+)\s*(?:Covered\s*)?(Cars?|Bikes?|Parking)/i);
                if (parkMatch) specs.push({ icon: 'fas fa-car', label: parkMatch[1] + ' Parking' });

                var roadMatch = fullText.match(/(\d+\s*ft(?:\s*(?:Road|Pitched|Highway))?)/i);
                if (roadMatch) specs.push({ icon: 'fas fa-road', label: roadMatch[1].replace(/\s+/g, ' ') });

                var faceMatch = fullText.match(/((?:North|South|East|West)(?:-(?:East|West))?\s*Facing)/i);
                if (faceMatch) specs.push({ icon: 'fas fa-compass', label: faceMatch[1].replace(/\s*Facing/i, '') });

                if (specs.length) {
                    var $row = $('<div class="lw-icon-specs"></div>');
                    specs.slice(0, 6).forEach(function (sp) {
                        $('<span></span>')
                            .append($('<i></i>').addClass(sp.icon))
                            .append(document.createTextNode(' ' + sp.label))
                            .appendTo($row);
                    });
                    $card.find('.lw-spec-grid').before($row);
                }
            });

            updateAllFilterCounts();
            renderSavedFilters();
            readUrlParams();
            applyListings(false);
        }

        // Property Detail Page Interactions
        if ($('#propertyDetailPage').length) {
            var $pdThumbs = $('#pdThumbs .pd-thumb');
            var pdIdx = 0;
            function showPdSlide(idx) {
                if (!$pdThumbs.length) return;
                pdIdx = (idx + $pdThumbs.length) % $pdThumbs.length;
                var $t = $pdThumbs.eq(pdIdx);
                $('#pdMainImg').attr('src', $t.data('src'));
                $pdThumbs.removeClass('is-active');
                $t.addClass('is-active');
                $('#pdPhotoCounter').html('<i class="fas fa-camera"></i> ' + (pdIdx + 1) + ' / ' + $pdThumbs.length);
            }
            $pdThumbs.on('click', function () { showPdSlide($(this).index()); });
            $('#pdPrevImg').on('click', function () { showPdSlide(pdIdx - 1); });
            $('#pdNextImg').on('click', function () { showPdSlide(pdIdx + 1); });

            $('#pdFavBtn').on('click', function () {
                $(this).toggleClass('is-saved').find('i').toggleClass('far fas');
            });
            $('#pdAskAiBtn').on('click', function () {
                if (typeof window.openGharAiModal === 'function') {
                    window.openGharAiModal($(this).data('ai-prompt'));
                }
            });

            // Curved Ask AI typewriter cycling callout
            var $pdTypeEl = $('#pdAiTypeText');
            if ($pdTypeEl.length) {
                var pdPrompts = [
                    'Get full property details with AI',
                    'Contact & inquire about this property',
                    'Compare this home with similar listings',
                    'Schedule a site visit with AI'
                ];
                var pIdx = 0, cIdx = 0, deleting = false;
                $('#pdAiCallout').on('click keydown', function (e) {
                    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
                    e.preventDefault();
                    if (typeof window.openGharAiModal === 'function') {
                        window.openGharAiModal(pdPrompts[pIdx] + ' — Budhanilkantha Luxury Bungalow (Rs. 2.95 Cr)');
                    }
                });
                (function pdTypeTick() {
                    var full = pdPrompts[pIdx];
                    if (!deleting) {
                        cIdx++;
                        $pdTypeEl.text(full.slice(0, cIdx));
                        if (cIdx >= full.length) {
                            deleting = true;
                            setTimeout(pdTypeTick, 1600);
                            return;
                        }
                        setTimeout(pdTypeTick, 48);
                    } else {
                        cIdx--;
                        $pdTypeEl.text(full.slice(0, cIdx));
                        if (cIdx <= 0) {
                            deleting = false;
                            pIdx = (pIdx + 1) % pdPrompts.length;
                            setTimeout(pdTypeTick, 350);
                            return;
                        }
                        setTimeout(pdTypeTick, 28);
                    }
                })();
            }
            $('#pdShareBtn').on('click', function () {
                if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
                var $i = $(this).find('i').removeClass('fa-share-alt').addClass('fa-check');
                setTimeout(function () { $i.removeClass('fa-check').addClass('fa-share-alt'); }, 1400);
            });
            $('#pdReadMoreBtn').on('click', function () {
                var $more = $('#pdDescMore');
                var open = $more.hasClass('d-none');
                $more.toggleClass('d-none', !open);
                $(this).html(open ? 'Read less <i class="fas fa-chevron-up"></i>' : 'Read more <i class="fas fa-chevron-down"></i>');
            });
            $('.pd-loc-tab').on('click', function () {
                var tab = $(this).data('loc-tab');
                $('.pd-loc-tab').removeClass('is-active');
                $(this).addClass('is-active');
                $('#pdLandmarksPanel').toggleClass('d-none', tab !== 'landmarks');
                $('#pdCommutePanel').toggleClass('d-none', tab !== 'commute');
            });
            $('.pd-trend-tab').on('click', function () {
                var mode = $(this).data('trend');
                $('.pd-trend-tab').removeClass('is-active');
                $(this).addClass('is-active');
                if (mode === 'rent') {
                    $('#pdTrendNote').html('Monthly rental rates for 4–5 BHK homes in Budhanilkantha grew <strong>+6.2%</strong> year-over-year.');
                    $('#pdTrendLineMain').attr('points', '105,134 255,116 405,94 545,62');
                    $('#pdTrendLineAvg').attr('points', '105,142 255,128 405,110 545,84');
                } else {
                    $('#pdTrendNote').html('Average residential land and house prices in Budhanilkantha rose <strong>+8.4%</strong> over the last 12 months.');
                    $('#pdTrendLineMain').attr('points', '105,126 255,104 405,78 545,42');
                    $('#pdTrendLineAvg').attr('points', '105,138 255,120 405,98 545,70');
                }
            });
            $('#pdInquiryForm').on('submit', function (e) {
                e.preventDefault();
                $('#pdFormMsg').removeClass('d-none');
                this.reset();
            });
        }

        // Sticky Section Nav Scroll-Spy & Active Tab (About & Property Detail pages)
        var $secNav = $('.pd-section-nav');
        if ($secNav.length) {
            function syncStickySectionTop() {
                var navEl = document.querySelector('.nav-bar');
                var h = navEl ? Math.round(navEl.getBoundingClientRect().height) : 56;
                document.documentElement.style.setProperty('--pd-sticky-top', (window.scrollY > 90 ? h : 0) + 'px');
            }
            syncStickySectionTop();
            $(window).on('scroll.pdTop resize.pdTop', syncStickySectionTop);

            var $secTabs = $secNav.find('.pd-sec-tab');
            var spySections = [];
            $secTabs.each(function () {
                var href = $(this).attr('href');
                if (href && href.charAt(0) === '#' && $(href).length) {
                    spySections.push({ id: href, $el: $(href), $tab: $(this) });
                }
            });
            var lastActiveId = null;
            var spyTicking = false;
            var lockSpyUntil = 0;
            function scrollTabIntoView($tab) {
                var track = $secNav.find('.pd-nav-track')[0];
                var tabEl = $tab && $tab[0];
                if (!track || !tabEl || track.scrollWidth <= track.clientWidth) return;
                var targetLeft = tabEl.offsetLeft - (track.clientWidth / 2) + (tabEl.offsetWidth / 2);
                if (typeof track.scrollTo === 'function') {
                    track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
                } else {
                    track.scrollLeft = Math.max(0, targetLeft);
                }
            }
            $secTabs.on('click', function () {
                var href = $(this).attr('href');
                if (href && href !== lastActiveId) {
                    lastActiveId = href;
                    $secTabs.removeClass('is-active');
                    $(this).addClass('is-active');
                    scrollTabIntoView($(this));
                }
                lockSpyUntil = Date.now() + 550;
            });
            function updateScrollSpy() {
                spyTicking = false;
                if (Date.now() < lockSpyUntil) return;
                var scrollPos = $(window).scrollTop() + 180;
                var active = spySections[0];
                for (var i = 0; i < spySections.length; i++) {
                    if (spySections[i].$el.offset().top <= scrollPos) {
                        active = spySections[i];
                    }
                }
                if (active && active.id !== lastActiveId) {
                    lastActiveId = active.id;
                    $secTabs.removeClass('is-active');
                    active.$tab.addClass('is-active');
                    scrollTabIntoView(active.$tab);
                }
            }
            if (spySections.length) {
                $(window).on('scroll.pdSpy', function () {
                    if (!spyTicking) {
                        spyTicking = true;
                        window.requestAnimationFrame(updateScrollSpy);
                    }
                });
                updateScrollSpy();
            }
        }

        // About Page: Mobile slider dots for Meet Our Verified Agents
        var $teamRow = $('#about-team .row');
        if ($teamRow.length) {
            var $teamCols = $teamRow.children('[class*="col-"]');
            if ($teamCols.length > 1 && !$('#aboutTeamDots').length) {
                var $tDots = $('<div class="about-team-dots" id="aboutTeamDots" aria-label="Agent slider pagination"></div>');
                $teamCols.each(function (i) {
                    $('<button type="button" class="about-team-dot"></button>')
                        .attr('aria-label', 'Show agent ' + (i + 1))
                        .toggleClass('is-active', i === 0)
                        .on('click', function () {
                            var rowEl = $teamRow[0];
                            var colEl = $teamCols.eq(i)[0];
                            if (rowEl && colEl) {
                                rowEl.scrollTo({ left: colEl.offsetLeft, behavior: 'smooth' });
                            }
                        })
                        .appendTo($tDots);
                });
                $teamRow.after($tDots);
                var tdTimer = null;
                $teamRow.on('scroll', function () {
                    if (tdTimer) return;
                    tdTimer = setTimeout(function () {
                        tdTimer = null;
                        var scrollLeft = $teamRow[0].scrollLeft;
                        var activeIdx = 0;
                        var bestDist = Infinity;
                        $teamCols.each(function (i) {
                            var dist = Math.abs(this.offsetLeft - scrollLeft);
                            if (dist < bestDist) { bestDist = dist; activeIdx = i; }
                        });
                        $tDots.find('.about-team-dot').removeClass('is-active').eq(activeIdx).addClass('is-active');
                    }, 60);
                });
            }
        }

        // About Page: Load More (+10) Previous Sales & Achievement Deals
        var $abDealsList = $('#abDealsList');
        if ($abDealsList.length) {
            var abMoreDeals = [
                { title: 'Sanepa Modern 4BHK Residence', loc: 'Sanepa, Lalitpur', spec: '5 Aana · Independent House', price: 'Rs. 3.15 Cr', status: 'sold', date: 'Mar 2026', img: '/static/img/service-1.jpg' },
                { title: 'Imadol Newly Built Family Home', loc: 'Imadol, Lalitpur', spec: '4.5 Aana · 4 BHK House', price: 'Rs. 2.60 Cr', status: 'sold', date: 'Mar 2026', img: '/static/img/service-2.jpg' },
                { title: 'Suryabinayak Highway Plot', loc: 'Suryabinayak, Bhaktapur', spec: '10 Aana · Commercial Land', price: 'Rs. 5.90 Cr', status: 'sold', date: 'Feb 2026', img: '/static/img/service-3.jpg' },
                { title: 'Kupondole IT Office Suite', loc: 'Kupondole, Lalitpur', spec: '1,500 sq.ft. · 4-Room Office', price: 'Rs. 88,000/mo', status: 'leased', date: 'Feb 2026', img: '/static/img/service-4.jpg' },
                { title: 'Sitapaila Duplex Colony Villa', loc: 'Sitapaila, Kathmandu', spec: '5.5 Aana · Gated Colony', price: 'Rs. 3.40 Cr', status: 'sold', date: 'Jan 2026', img: '/static/img/service-5.jpg' },
                { title: 'Lazimpat Terrace Penthouse', loc: 'Lazimpat, Kathmandu', spec: '2,400 sq.ft. · 4 BHK Penthouse', price: 'Rs. 2.95 Cr', status: 'sold', date: 'Jan 2026', img: '/static/img/service-6.jpg' },
                { title: 'Putalisadak Glass Showroom', loc: 'Putalisadak, Kathmandu', spec: '1,800 sq.ft. · Retail Floor', price: 'Rs. 95,000/mo', status: 'leased', date: 'Dec 2025', img: '/static/img/blog-1.jpg' },
                { title: 'Thimi Contemporary 3BHK House', loc: 'Madhyapur Thimi, Bhaktapur', spec: '4 Aana · 16 ft Road', price: 'Rs. 1.95 Cr', status: 'sold', date: 'Dec 2025', img: '/static/img/blog-2.jpg' },
                { title: 'Baluwatar Executive Apartment', loc: 'Baluwatar, Kathmandu', spec: '1,950 sq.ft. · 3 BHK Luxury', price: 'Rs. 1.25 L/mo', status: 'leased', date: 'Nov 2025', img: '/static/img/blog-3.jpg' },
                { title: 'Hattigauda Colony Bungalow', loc: 'Hattigauda, Kathmandu', spec: '9 Aana · 5 BHK Bungalow', price: 'Rs. 4.65 Cr', status: 'sold', date: 'Nov 2025', img: '/static/img/post-1.jpg' },
                { title: 'Nagarkot Scenic Resort Plot', loc: 'Nagarkot, Bhaktapur', spec: '1 Ropani · Mountain View', price: 'Rs. 5.75 Cr', status: 'sold', date: 'Oct 2025', img: '/static/img/post-2.jpg' },
                { title: 'Birauta Lakeview Residence', loc: 'Birauta, Pokhara', spec: '5 Aana · 4 BHK House', price: 'Rs. 2.40 Cr', status: 'sold', date: 'Oct 2025', img: '/static/img/post-3.jpg' },
                { title: 'Koteshwor Ring Road Shutter', loc: 'Koteshwor, Kathmandu', spec: '320 sq.ft. · Retail Shutter', price: 'Rs. 28,000/mo', status: 'leased', date: 'Sep 2025', img: '/static/img/post-4.jpg' },
                { title: 'Chobhar Peaceful Hill Plot', loc: 'Chobhar, Kathmandu', spec: '6 Aana · Residential Land', price: 'Rs. 2.28 Cr', status: 'sold', date: 'Sep 2025', img: '/static/img/post-5.jpg' },
                { title: 'Patan Heritage Boutique Space', loc: 'Patan Dhoka, Lalitpur', spec: '1,600 sq.ft. · Commercial', price: 'Rs. 75,000/mo', status: 'leased', date: 'Aug 2025', img: '/static/img/portfolio-2.jpg' },
                { title: 'Kalanki 6-Storey Complex', loc: 'Kalanki, Kathmandu', spec: '9 Aana · Commercial Hub', price: 'Rs. 8.50 Cr', status: 'sold', date: 'Aug 2025', img: '/static/img/portfolio-5.jpg' },
                { title: 'Pulchowk Executive Studio', loc: 'Pulchowk, Lalitpur', spec: '680 sq.ft. · 1 BHK Studio', price: 'Rs. 32,000/mo', status: 'leased', date: 'Jul 2025', img: '/static/img/portfolio-4.jpg' },
                { title: 'Lokanthali 2BHK Family Flat', loc: 'Lokanthali, Bhaktapur', spec: '920 sq.ft. · 2 BHK Flat', price: 'Rs. 26,000/mo', status: 'leased', date: 'Jul 2025', img: '/static/img/portfolio-6.jpg' },
                { title: 'New Road Pokhara Office Floor', loc: 'New Road, Pokhara', spec: '1,250 sq.ft. · 3-Room Office', price: 'Rs. 52,000/mo', status: 'leased', date: 'Jun 2025', img: '/static/img/portfolio-1.jpg' },
                { title: 'Budhanilkantha Pine Villa', loc: 'Budhanilkantha, Kathmandu', spec: '7 Aana · 5 BHK Villa', price: 'Rs. 3.85 Cr', status: 'sold', date: 'Jun 2025', img: '/static/img/portfolio-3.jpg' }
            ];
            var abOffset = 0;
            var AB_BATCH = 10;
            function updateAbCount() {
                var shown = $abDealsList.find('.ab-deal-row').length;
                var total = 6 + abMoreDeals.length;
                $('#abDealsCount').text('Showing ' + shown + ' of ' + total + ' notable deals');
            }
            updateAbCount();
            $('#abLoadMoreDeals').on('click', function () {
                var $btn = $(this);
                var slice = abMoreDeals.slice(abOffset, abOffset + AB_BATCH);
                slice.forEach(function (d) {
                    var badgeCls = d.status === 'leased' ? 'ab-badge-leased' : 'ab-badge-sold';
                    var badgeTxt = d.status === 'leased' ? 'Leased' : 'Sold';
                    var $row = $('<div class="ab-deal-row"></div>').attr('data-status', d.status)
                        .append($('<img class="ab-deal-thumb" loading="lazy">').attr('src', d.img).attr('alt', d.title))
                        .append($('<div class="ab-deal-main"></div>')
                            .append($('<h3></h3>').text(d.title))
                            .append($('<p></p>').append('<i class="fas fa-map-marker-alt"></i> ').append(document.createTextNode(d.loc + ' \u00b7 ' + d.spec))))
                        .append($('<span class="ab-deal-price"></span>').text(d.price))
                        .append($('<span class="ab-deal-badge"></span>').addClass(badgeCls).text(badgeTxt))
                        .append($('<span class="ab-deal-date"></span>').text(d.date));
                    $abDealsList.append($row);
                });
                abOffset += slice.length;
                updateAbCount();
                if (abOffset >= abMoreDeals.length) {
                    $btn.prop('disabled', true).text('All Deals Loaded');
                }
            });
        }

        // Contact Page AI Quick-Connect Chat Screen
        var $cchatForm = $('#cchatForm');
        if ($cchatForm.length) {
            var $cchatMessages = $('#cchatMessages');
            var $cchatInput = $('#cchatInput');
            var cchatStep = 'initial'; // initial -> ask_name -> ask_need -> done
            var cchatLead = { phone: '', name: '', need: '' };

            function scrollCchat() {
                $cchatMessages.scrollTop($cchatMessages[0].scrollHeight);
            }
            function escHtml(s) {
                return $('<div>').text(s).html();
            }

            function handleCchatSubmit(raw) {
                var text = $.trim(raw);
                if (!text) return;
                $('<div class="cchat-msg cchat-msg-user"></div>').text(text).appendTo($cchatMessages);
                $cchatInput.val('');
                scrollCchat();

                var phoneMatch = text.match(/(\+?\d[\d\s\-]{6,14}\d)/);
                if (phoneMatch) cchatLead.phone = $.trim(phoneMatch[1]);

                var $thinking = $('<div class="cchat-msg cchat-msg-bot"><div class="ai-thinking"><span></span><span></span><span></span></div></div>').appendTo($cchatMessages);
                scrollCchat();

                setTimeout(function () {
                    $thinking.remove();
                    var $bot = $('<div class="cchat-msg cchat-msg-bot"></div>');

                    if (!cchatLead.phone) {
                        $bot.append($('<p class="mb-1"></p>').html(
                            'I\'d be happy to help! 🙏 First, could you please share your <strong>phone number</strong> so our team can send an SMS and call you back?'
                        ));
                        $bot.append($('<div class="cchat-reply-box"></div>').html(
                            '<strong>Ghar Niwas Office Details</strong><br>' +
                            'Address: Durbar Marg, Ward 1, Kathmandu 44600, Nepal<br>' +
                            'Office: <a href="tel:+977014234567" style="color:#c78a09;font-weight:700;">+977-01-4234567</a><br>' +
                            'Mobile / WhatsApp: <a href="tel:+9779851000000" style="color:#c78a09;font-weight:700;">+977-9851000000</a>'
                        ));
                        cchatStep = 'ask_phone';
                        $cchatInput.attr('placeholder', 'Enter your phone number (e.g. 98XXXXXXXX)...');
                    } else if (cchatStep === 'initial' || cchatStep === 'ask_phone') {
                        $bot.append('<div class="cchat-reply-status"><i class="fas fa-check-circle"></i> Message noted — callback scheduled</div>');
                        $bot.append($('<p class="mb-1"></p>').html(
                            'We have noted your number <strong>' + escHtml(cchatLead.phone) + '</strong>. Our team will send an SMS and call you back shortly.'
                        ));
                        $bot.append($('<div class="cchat-reply-box"></div>').html(
                            '<strong>Ghar Niwas Office Details</strong><br>' +
                            'Address: Durbar Marg, Ward 1, Kathmandu 44600, Nepal<br>' +
                            'Office: <a href="tel:+977014234567" style="color:#c78a09;font-weight:700;">+977-01-4234567</a><br>' +
                            'Mobile / WhatsApp: <a href="tel:+9779851000000" style="color:#c78a09;font-weight:700;">+977-9851000000</a><br>' +
                            'Sales &amp; Visits: <a href="tel:+9779801000000" style="color:#c78a09;font-weight:700;">+977-9801000000</a><br>' +
                            'Email: <a href="mailto:info@gharniwas.com.np" style="color:#030f27;font-weight:600;">info@gharniwas.com.np</a>'
                        ));
                        $bot.append($('<p class="mt-2 mb-0" style="font-size:12.5px;color:#374151;"></p>').html(
                            'If you don\'t mind, may I know your <strong>good name</strong> so our advisor can greet you personally? 😊'
                        ));
                        cchatStep = 'ask_name';
                        $cchatInput.attr('placeholder', 'Your name (optional)...');
                    } else if (cchatStep === 'ask_name') {
                        cchatLead.name = text;
                        $bot.append($('<p class="mb-1"></p>').html(
                            'Lovely to meet you, <strong>' + escHtml(cchatLead.name) + '</strong>! 🙏'
                        ));
                        $bot.append($('<p class="mb-0"></p>').html(
                            'To help us prepare better before we call — what are you interested in (e.g., <em>buying a house, renting a flat, plot, or site visit</em>) and preferred area?'
                        ));
                        $bot.append($('<div class="cchat-chips">' +
                            '<button type="button" class="cchat-chip" data-msg="Buying a house in Kathmandu">Buy a house</button>' +
                            '<button type="button" class="cchat-chip" data-msg="Renting a 2-3 BHK apartment">Rent a flat</button>' +
                            '<button type="button" class="cchat-chip" data-msg="Looking for a residential plot">Land / Plot</button>' +
                            '</div>'));
                        cchatStep = 'ask_need';
                        $cchatInput.attr('placeholder', 'Property type, area, or preferred call time...');
                    } else if (cchatStep === 'ask_need') {
                        cchatLead.need = text;
                        $bot.append('<div class="cchat-reply-status"><i class="fas fa-heart" style="color:#c78a09;"></i> All set — thank you!</div>');
                        $bot.append($('<p class="mb-0"></p>').html(
                            'Got it' + (cchatLead.name ? ', <strong>' + escHtml(cchatLead.name) + '</strong>' : '') + '! We\'ve noted <em>"' + escHtml(cchatLead.need) + '"</em>' +
                            (cchatLead.phone ? ' along with <strong>' + escHtml(cchatLead.phone) + '</strong>' : '') +
                            '. Our Ghar Niwas advisor will reach out to you very soon. Have a wonderful day! ✨'
                        ));
                        cchatStep = 'done';
                        $cchatInput.attr('placeholder', 'Add any extra note...');
                    } else {
                        $bot.append('<div class="cchat-reply-status"><i class="fas fa-check-circle"></i> Extra note saved</div>');
                        $bot.append($('<p class="mb-0"></p>').html(
                            'Thank you' + (cchatLead.name ? ', <strong>' + escHtml(cchatLead.name) + '</strong>' : '') + '! We\'ve added this note to your callback request.'
                        ));
                    }

                    $bot.appendTo($cchatMessages);
                    scrollCchat();
                }, 480);
            }

            $cchatForm.on('submit', function (e) {
                e.preventDefault();
                handleCchatSubmit($cchatInput.val());
            });
            $cchatMessages.on('click', '.cchat-chip', function () {
                handleCchatSubmit($(this).data('msg'));
            });
        }

        // Sync Mega Menu width & left offset to exact black navbar width
        function syncMegaMenuWidth() {
            if (window.innerWidth < 992) return;
            var navbarEl = document.querySelector('.nav-bar .navbar');
            var navListEl = document.querySelector('.nav-bar .navbar-nav');
            if (!navbarEl || !navListEl) return;
            var barRect = navbarEl.getBoundingClientRect();
            var listRect = navListEl.getBoundingClientRect();
            var leftOffset = barRect.left - listRect.left;
            var barWidth = barRect.width;
            $('.nav-bar .gn-mega-menu').css({
                '--mega-left': leftOffset + 'px',
                '--mega-width': barWidth + 'px'
            });
        }
        syncMegaMenuWidth();
        $(window).on('resize.megaSync scroll.megaSync', syncMegaMenuWidth);
        $('.nav-bar .gn-mega-parent').on('mouseenter click', syncMegaMenuWidth);

        // Mobile mega-menu: render inside dedicated host right below scrollable navbar-nav (never clipped)
        var $mobHost = $('<div id="mobMegaHost" class="mob-mega-host"></div>');
        var $navCollapse = $('#navbarCollapse');
        if ($navCollapse.length) {
            $navCollapse.children('.navbar-nav').after($mobHost);
        }
        var $activeMobTrigger = null;
        $('.nav-bar .gn-mega-parent > a.dropdown-toggle').on('click', function (e) {
            if (window.innerWidth >= 992) return;
            e.preventDefault();
            e.stopPropagation();
            var $trigger = $(this);
            var $parent = $trigger.parent('.gn-mega-parent');
            var $menu = $parent.children('.gn-mega-menu');
            var sameOpen = $activeMobTrigger && $activeMobTrigger[0] === this && $mobHost.hasClass('is-open');

            $('.nav-bar .gn-mega-parent').removeClass('show');
            $('.nav-bar .gn-mega-parent > a.dropdown-toggle').attr('aria-expanded', 'false');
            $mobHost.empty().removeClass('is-open');

            if (sameOpen) {
                $activeMobTrigger = null;
                return;
            }
            $activeMobTrigger = $trigger;
            $parent.addClass('show');
            $trigger.attr('aria-expanded', 'true');
            var $clone = $menu.clone(false).removeClass('dropdown-menu').addClass('mob-mega-inner').show();
            $mobHost.append($clone).addClass('is-open');
        });
        $('#navbarCollapse').on('hidden.bs.collapse', function () {
            $mobHost.empty().removeClass('is-open');
            $('.nav-bar .gn-mega-parent').removeClass('show');
            $activeMobTrigger = null;
        }).on('shown.bs.collapse', function () {
            if (window.innerWidth >= 992) return;
            var navEl = document.querySelector('#navbarCollapse .navbar-nav');
            var activeEl = navEl && navEl.querySelector('.nav-link.active');
            if (!navEl || !activeEl || navEl.scrollWidth <= navEl.clientWidth) return;
            var targetLeft = activeEl.offsetLeft - (navEl.clientWidth / 2) + (activeEl.offsetWidth / 2);
            if (typeof navEl.scrollTo === 'function') {
                navEl.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
            } else {
                navEl.scrollLeft = Math.max(0, targetLeft);
            }
        });

        // Compact Property Cards (Home): Short time next to category + Full-card click
        function formatShortTime(raw) {
            var s = $.trim(raw || '').toLowerCase();
            if (!s) return '';
            if (s.indexOf('today') !== -1 || s.indexOf('just') !== -1) return '1h';
            if (s.indexOf('yesterday') !== -1) return '1d';
            var m = s.match(/(\d+)\s*(min|minute|hr|hour|day|wk|week|mo|month|yr|year)/);
            if (!m) return s.replace(/\s*ago\s*/g, '');
            var n = m[1];
            var u = m[2];
            if (u.indexOf('min') === 0) return n + 'm';
            if (u.indexOf('h') === 0) return n + 'h';
            if (u.indexOf('d') === 0) return n + 'd';
            if (u.indexOf('w') === 0) return n + 'w';
            if (u.indexOf('mo') === 0) return n + 'mo';
            if (u.indexOf('y') === 0) return n + 'y';
            return n + u.charAt(0);
        }
        $('.property-card').each(function () {
            var $card = $(this);
            var $cat = $card.find('.property-category-tag');
            var rawTime = $card.find('.property-meta').text();
            var shortTime = formatShortTime(rawTime);
            if ($cat.length && !$cat.parent().hasClass('property-cat-row')) {
                var $row = $('<div class="property-cat-row"></div>');
                $cat.before($row);
                $row.append($cat);
                if (shortTime) {
                    $('<span class="property-time-short"></span>').text(shortTime).appendTo($row);
                }
            }
            // Move price into body right under category row on both desktop & mobile to match /portfolio/ card design 1:1
            var $price = $card.find('.property-card-media .property-price');
            if ($price.length && $card.find('.property-cat-row').length) {
                $price.addClass('is-mob-inline-price').insertAfter($card.find('.property-cat-row'));
            }
            // Add love / favorite icon button matching /portfolio/ .lw-fav-btn
            var $media = $card.find('.property-card-media');
            if ($media.length && !$media.find('.property-fav-btn').length) {
                $media.append('<button type="button" class="lw-fav-btn property-fav-btn" aria-label="Save property"><i class="far fa-heart"></i></button>');
            }
        });
        $(document).on('click', '.property-fav-btn', function (e) {
            e.preventDefault();
            e.stopPropagation();
            if (typeof window.gnToggleFavorite === 'function') {
                window.gnToggleFavorite($(this));
            }
        });

        // ===== Auth-Gated Favorites + Logged-In Account Menu =====
        var GN_SESSION_KEY = 'gn_demo_session_v1';
        var GN_FAVS_KEY = 'gn_favorites_v1';
        var GN_PENDING_KEY = 'gn_pending_fav_v1';

        function gnGetSession() {
            try { return JSON.parse(localStorage.getItem(GN_SESSION_KEY) || 'null'); } catch (e) { return null; }
        }
        function gnGetFavs() {
            try { return JSON.parse(localStorage.getItem(GN_FAVS_KEY) || '[]'); } catch (e) { return []; }
        }
        function gnSaveFavs(list) {
            try { localStorage.setItem(GN_FAVS_KEY, JSON.stringify(list)); } catch (e) {}
        }
        function gnShowToast(msg) {
            var $t = $('#gnMiniToast');
            if (!$t.length) {
                $t = $('<div id="gnMiniToast" class="gn-mini-toast"></div>').appendTo('body');
            }
            $t.text(msg).addClass('is-show');
            clearTimeout(window._gnToastTimer);
            window._gnToastTimer = setTimeout(function () { $t.removeClass('is-show'); }, 2600);
        }
        function gnExtractCardData($btn) {
            var $card = $btn.closest('.property-card, .lw-card');
            var title = $.trim($card.find('.property-title, .lw-card-title-row h2').first().text()) || 'Saved Property';
            var price = $.trim($card.find('.property-price, .lw-card-price strong').first().text()) || '';
            var loc = $.trim($card.find('.property-location, .lw-card-loc, .lw-card-sub').first().text()) || '';
            var img = $card.find('img').first().attr('src') || '';
            var url = $card.find('.property-detail-link, .property-title a, a').first().attr('href') || '/property/';
            return { title: title, price: price, loc: loc, img: img, url: url, returnUrl: window.location.pathname + window.location.search };
        }
        function gnSyncFavButtons() {
            var favs = gnGetFavs();
            var titles = {};
            favs.forEach(function (f) { titles[f.title] = true; });
            $('.property-fav-btn, .lw-fav-btn').each(function () {
                var $b = $(this);
                var data = gnExtractCardData($b);
                var saved = !!titles[data.title];
                $b.toggleClass('is-saved', saved);
                $b.find('i').toggleClass('fas', saved).toggleClass('far', !saved);
            });
            $('#gnFavCountBadge, #gnMobFavCountBadge').text(favs.length);
        }
        window.gnToggleFavorite = function ($btn) {
            var user = gnGetSession();
            var item = gnExtractCardData($btn);
            if (!user) {
                try { localStorage.setItem(GN_PENDING_KEY, JSON.stringify(item)); } catch (e) {}
                window.location.href = '/login/?next=' + encodeURIComponent(item.returnUrl || '/');
                return;
            }
            var favs = gnGetFavs();
            var idx = favs.findIndex(function (f) { return f.title === item.title; });
            if (idx !== -1) {
                favs.splice(idx, 1);
                gnSaveFavs(favs);
                gnSyncFavButtons();
                gnShowToast('Removed from My Favorites');
            } else {
                favs.unshift(item);
                gnSaveFavs(favs);
                gnSyncFavButtons();
                gnShowToast('Saved to My Favorites!');
            }
        };
        function gnRenderFavModal() {
            var favs = gnGetFavs();
            var $list = $('#gnFavList').empty();
            if (!favs.length) {
                $list.html('<div class="gn-fav-empty"><i class="far fa-heart"></i><p>No favorite properties yet. Tap the heart icon on any property to save it here.</p></div>');
                return;
            }
            favs.forEach(function (f, i) {
                var $row = $('<div class="gn-fav-item"></div>');
                var $link = $('<a class="gn-fav-link"></a>').attr('href', f.url || '/property/');
                if (f.img) $link.append($('<img>').attr({ src: f.img, alt: f.title }));
                var $info = $('<div class="gn-fav-info"></div>');
                $info.append($('<strong></strong>').text(f.title));
                if (f.price) $info.append($('<span class="gn-fav-price"></span>').text(f.price));
                if (f.loc) $info.append($('<small></small>').text(f.loc));
                $link.append($info);
                var $rm = $('<button type="button" class="gn-fav-rm" aria-label="Remove">&times;</button>').on('click', function () {
                    var cur = gnGetFavs();
                    cur.splice(i, 1);
                    gnSaveFavs(cur);
                    gnSyncFavButtons();
                    gnRenderFavModal();
                });
                $row.append($link, $rm);
                $list.append($row);
            });
        }
        function gnSyncHeaderAuth() {
            var user = gnGetSession();
            if (user) {
                $('#gnNavLoginBtn, #gnMobLoginBtn').addClass('d-none');
                $('#gnUserMenuWrap, #gnMobUserMenuWrap').removeClass('d-none');
                $('#gnUdName, #gnMobUdName').text(user.name || 'Ghar Niwas User');
                $('#gnUdPhone, #gnMobUdPhone').text(user.phone || user.email || '');
                var dashUrl = user.role === 'admin' ? '/admin-dashboard/' : (user.role === 'agent' ? '/agent-dashboard/' : '/user-dashboard/');
                $('.gn-ud-dash-link').attr('href', dashUrl);
            } else {
                $('#gnNavLoginBtn, #gnMobLoginBtn').removeClass('d-none');
                $('#gnUserMenuWrap, #gnMobUserMenuWrap').addClass('d-none');
                $('#gnUserDropdown, #gnMobUserDropdown').addClass('d-none');
            }
            gnSyncFavButtons();
        }
        $('#gnUserTrigger').on('click', function (e) {
            e.stopPropagation();
            var $dd = $('#gnUserDropdown');
            var open = $dd.hasClass('d-none');
            $dd.toggleClass('d-none', !open);
            $(this).attr('aria-expanded', open ? 'true' : 'false');
        });
        $('#gnMobUserTrigger').on('click', function (e) {
            e.stopPropagation();
            var $dd = $('#gnMobUserDropdown');
            var open = $dd.hasClass('d-none');
            $dd.toggleClass('d-none', !open);
            $(this).attr('aria-expanded', open ? 'true' : 'false');
        });
        $(document).on('click', function (e) {
            if (!$(e.target).closest('#gnUserMenuWrap').length) {
                $('#gnUserDropdown').addClass('d-none');
                $('#gnUserTrigger').attr('aria-expanded', 'false');
            }
            if (!$(e.target).closest('#gnMobUserMenuWrap').length) {
                $('#gnMobUserDropdown').addClass('d-none');
                $('#gnMobUserTrigger').attr('aria-expanded', 'false');
            }
        });
        $('#gnOpenFavsBtn, #gnMobOpenFavsBtn').on('click', function () {
            $('#gnUserDropdown, #gnMobUserDropdown').addClass('d-none');
            gnRenderFavModal();
            $('#gnFavModalOverlay').removeClass('d-none').attr('aria-hidden', 'false');
        });
        $('#gnFavCloseBtn, #gnFavModalOverlay').on('click', function (e) {
            if (e.target === this) {
                $('#gnFavModalOverlay').addClass('d-none').attr('aria-hidden', 'true');
            }
        });
        $('#gnUdLogoutBtn, #gnMobUdLogoutBtn').on('click', function () {
            try { localStorage.removeItem(GN_SESSION_KEY); } catch (e) {}
            gnSyncHeaderAuth();
            gnShowToast('Logged out successfully.');
        });
        gnSyncHeaderAuth();
        try {
            var toastMsg = localStorage.getItem('gn_fav_toast_v1');
            if (toastMsg) {
                localStorage.removeItem('gn_fav_toast_v1');
                setTimeout(function () { gnShowToast(toastMsg); }, 350);
            }
        } catch (e) {}
        $(document).on('click', '.property-card', function (e) {
            if ($(e.target).closest('a, button').length) return;
            var href = $(this).find('.property-detail-link').attr('href') || $(this).find('.property-title a').attr('href');
            if (href) {
                if (typeof window.showGnLoader === 'function') window.showGnLoader();
                window.location.href = href;
            }
        });

        // Mega-menu << / >> horizontal slider arrows (desktop: scroll across all 7 categories)
        function updateMegaArrows($wrap) {
            var grid = $wrap.find('.gn-mega-grid')[0];
            if (!grid) return;
            var maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth - 2);
            $wrap.find('.gn-mega-prev').prop('disabled', grid.scrollLeft <= 2);
            $wrap.find('.gn-mega-next').prop('disabled', grid.scrollLeft >= maxScroll);
        }
        $(document).on('click', '.gn-mega-prev, .gn-mega-next', function (e) {
            e.preventDefault();
            e.stopPropagation();
            var $wrap = $(this).closest('.gn-mega-slider-wrap');
            var grid = $wrap.find('.gn-mega-grid')[0];
            if (!grid) return;
            var step = Math.max(220, Math.round(grid.clientWidth * 0.52));
            var dir = $(this).hasClass('gn-mega-next') ? 1 : -1;
            grid.scrollBy({ left: dir * step, behavior: 'smooth' });
            setTimeout(function () { updateMegaArrows($wrap); }, 360);
        });
        $('.nav-bar .gn-mega-parent').on('mouseenter', function () {
            var $wrap = $(this).find('.gn-mega-slider-wrap');
            setTimeout(function () { updateMegaArrows($wrap); }, 60);
        });
        $('.gn-mega-grid').on('scroll', function () {
            updateMegaArrows($(this).closest('.gn-mega-slider-wrap'));
        });

        // Mobile-only Load More (+6 items / 3 rows) per home page property grid
        if (window.matchMedia('(max-width: 575.98px)').matches) {
            $('.property-grid').each(function () {
                var $grid = $(this);
                var $cards = $grid.find('.property-card');
                var MOB_STEP = 6;
                if ($cards.length <= MOB_STEP) return;
                $cards.slice(MOB_STEP).addClass('is-mob-hidden');
                var shown = MOB_STEP;
                var $wrap = $('<div class="mob-load-more-wrap"></div>');
                var $btn = $('<button type="button" class="mob-load-more-btn">Load More <i class="fas fa-chevron-down"></i></button>').appendTo($wrap);
                $grid.after($wrap);
                $btn.on('click', function () {
                    var $hidden = $grid.find('.property-card.is-mob-hidden');
                    $hidden.slice(0, MOB_STEP).removeClass('is-mob-hidden');
                    shown += MOB_STEP;
                    if (shown >= $cards.length) {
                        $wrap.remove();
                    }
                });
            });
        }

        // Smoothly slide floating AI chat icon up vertically when back-to-top appears
        $(window).on('scroll.bttSync', function () {
            $('body').toggleClass('has-back-to-top', $(window).scrollTop() > 200);
        });
        $('body').toggleClass('has-back-to-top', $(window).scrollTop() > 200);

        // Hero Video borderless vertical-line typing & reverse effect
        var $heroTypeEl = $('#heroTypeText');
        if ($heroTypeEl.length) {
            var heroLines = [
                'Find your best property match effortlessly',
                'Search homes, apartments & plots with AI',
                'Get notified instantly on matching listings',
                'Compare top properties side by side',
                'Schedule site visits in just one tap',
                'Explore verified locations across Nepal'
            ];
            var hIdx = 0, hcIdx = 0, hDeleting = false;
            (function heroTypeTick() {
                var full = heroLines[hIdx];
                if (!hDeleting) {
                    hcIdx++;
                    $heroTypeEl.text(full.slice(0, hcIdx));
                    if (hcIdx >= full.length) {
                        hDeleting = true;
                        setTimeout(heroTypeTick, 1750);
                        return;
                    }
                    setTimeout(heroTypeTick, 46);
                } else {
                    hcIdx--;
                    $heroTypeEl.text(full.slice(0, hcIdx));
                    if (hcIdx <= 0) {
                        hDeleting = false;
                        hIdx = (hIdx + 1) % heroLines.length;
                        setTimeout(heroTypeTick, 350);
                        return;
                    }
                    setTimeout(heroTypeTick, 24);
                }
            })();
        }

        // Useful Collections: show first 10 only + Load More button
        var $ucGrid = $('.useful-collections-grid');
        if ($ucGrid.length) {
            var $ucItems = $ucGrid.children();
            var UC_STEP = 10;
            if ($ucItems.length > UC_STEP) {
                $ucItems.slice(UC_STEP).addClass('is-col-hidden');
                var ucShown = UC_STEP;
                var $ucWrap = $('<div class="uc-load-more-wrap"></div>');
                var $ucBtn = $('<button type="button" class="uc-load-more-btn">Load More <i class="fas fa-chevron-down"></i></button>').appendTo($ucWrap);
                $ucGrid.after($ucWrap);
                $ucBtn.on('click', function () {
                    $ucGrid.children('.is-col-hidden').slice(0, UC_STEP).removeClass('is-col-hidden');
                    ucShown += UC_STEP;
                    if (ucShown >= $ucItems.length) {
                        $ucWrap.remove();
                    }
                });
            }
        }
    });
    
})(jQuery);

