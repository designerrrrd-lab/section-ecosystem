/**
 * Ecosystem Cards Accordion Animation
 * Handles open/close state animations for ecosystem cards (viewport >= 992px)
 */

document.addEventListener('DOMContentLoaded', function () {
    // Only apply for viewports >= 992px
    if (window.innerWidth < 992) return;

    const cards = {
        ordering: document.querySelector('.mockup-wrapper.ecosystem-card.ordering-app'),
        driver: document.querySelector('.mockup-wrapper.ecosystem-card.driver-app'),
        merchant: document.querySelector('.mockup-wrapper.ecosystem-card.merchant-app')
    };

    const featureLists = {
        ordering: document.querySelector('.feature-list.ordering-app'),
        driver: document.querySelector('.feature-list.driver-app'),
        merchant: document.querySelector('.feature-list.merchant-app')
    };

    const featurelistContainers = {
        ordering: document.querySelector('.orderingapp-featurelist'),
        driver: document.querySelector('.driverapp-featurelist'),
        merchant: document.querySelector('.merchantapp-featurelist')
    };

    // Get feature-name-para-wrapper elements for each card
    const featureNameWrappers = {
        ordering: cards.ordering ? cards.ordering.querySelector('.feature-name-para-wrapper.light-mode.ecosystem') : null,
        driver: cards.driver ? cards.driver.querySelector('.feature-name-para-wrapper.light-mode.ecosystem') : null,
        merchant: cards.merchant ? cards.merchant.querySelector('.feature-name-para-wrapper.light-mode.ecosystem') : null
    };

    // Get up-arrow elements for each card
    const upArrows = {
        ordering: cards.ordering ? cards.ordering.querySelector('.up-arrow') : null,
        driver: cards.driver ? cards.driver.querySelector('.up-arrow') : null,
        merchant: cards.merchant ? cards.merchant.querySelector('.up-arrow') : null
    };

    // Get eco-descr-fix-w elements for each card
    const ecoDescrs = {
        ordering: cards.ordering ? cards.ordering.querySelector('.eco-descr-fix-w') : null,
        driver: cards.driver ? cards.driver.querySelector('.eco-descr-fix-w') : null,
        merchant: cards.merchant ? cards.merchant.querySelector('.eco-descr-fix-w') : null
    };

    // Exit if elements not found
    if (!cards.ordering || !cards.driver || !cards.merchant) return;

    // Measure and set fixed height for feature-name-para-wrapper based on the open card (ordering app)
    const featureNameWrapperHeight = featureNameWrappers.ordering ? featureNameWrappers.ordering.offsetHeight : null;

    if (featureNameWrapperHeight) {
        // Apply fixed height to all feature-name-para-wrapper elements
        Object.values(featureNameWrappers).forEach(wrapper => {
            if (wrapper) {
                wrapper.style.height = featureNameWrapperHeight + 'px';
                wrapper.style.minHeight = featureNameWrapperHeight + 'px';
            }
        });
    }

    // Measure and set fixed height for featurelist containers based on the ordering app (open state)
    const featurelistContainerHeight = featurelistContainers.ordering ? featurelistContainers.ordering.offsetHeight : null;

    if (featurelistContainerHeight) {
        // Apply fixed height to all featurelist containers to prevent height changes during animation
        Object.values(featurelistContainers).forEach(container => {
            if (container) {
                container.style.height = featurelistContainerHeight + 'px';
                container.style.minHeight = featurelistContainerHeight + 'px';
            }
        });
    }

    // Measure and set fixed width for feature lists based on ordering app's feature list
    const orderingFeatureListWidth = featureLists.ordering ? featureLists.ordering.offsetWidth : null;

    if (orderingFeatureListWidth) {
        // Apply fixed width to all feature lists to prevent text reflow
        Object.values(featureLists).forEach(list => {
            if (list) {
                list.style.width = orderingFeatureListWidth + 'px';
                list.style.minWidth = orderingFeatureListWidth + 'px';
                list.style.maxWidth = orderingFeatureListWidth + 'px';
            }
        });
    }

    // Measure and set fixed width for eco-descr-fix-w based on ordering app's description
    const ecoDescrWidth = ecoDescrs.ordering ? ecoDescrs.ordering.offsetWidth : null;

    if (ecoDescrWidth) {
        // Apply fixed width to all eco-descr-fix-w elements to prevent text reflow
        Object.values(ecoDescrs).forEach(descr => {
            if (descr) {
                descr.style.width = ecoDescrWidth + 'px';
                descr.style.minWidth = ecoDescrWidth + 'px';
                descr.style.maxWidth = ecoDescrWidth + 'px';
            }
        });
    }

    // Track currently active card
    let activeCard = 'ordering';

    /**
     * Opens a card and closes the currently active one
     * @param {string} cardKey - The key of the card to open ('ordering', 'driver', 'merchant')
     */
    function openCard(cardKey) {
        if (cardKey === activeCard) return;

        const previousActive = activeCard;
        activeCard = cardKey;

        // === Close the previously active card ===
        if (cards[previousActive]) {
            cards[previousActive].classList.remove('is-active');
            cards[previousActive].classList.add('is-closed');
        }
        if (featurelistContainers[previousActive]) {
            featurelistContainers[previousActive].classList.remove('open');
            featurelistContainers[previousActive].classList.add('close');
        }
        if (featureNameWrappers[previousActive]) {
            featureNameWrappers[previousActive].classList.add('close');
        }
        // Add closed class to up-arrow of closing card
        if (upArrows[previousActive]) {
            upArrows[previousActive].classList.add('closed');
        }
        // Add hide class to eco-descr-fix-w of closing card
        if (ecoDescrs[previousActive]) {
            ecoDescrs[previousActive].classList.add('hide');
        }

        // === Open the clicked card ===
        if (cards[cardKey]) {
            cards[cardKey].classList.remove('is-closed');
            cards[cardKey].classList.add('is-active');
        }
        if (featurelistContainers[cardKey]) {
            featurelistContainers[cardKey].classList.remove('close');
            featurelistContainers[cardKey].classList.add('open');
        }
        if (featureNameWrappers[cardKey]) {
            featureNameWrappers[cardKey].classList.remove('close');
        }
        // Remove closed class from up-arrow of opening card
        if (upArrows[cardKey]) {
            upArrows[cardKey].classList.remove('closed');
        }
        // Remove hide class from eco-descr-fix-w of opening card
        if (ecoDescrs[cardKey]) {
            ecoDescrs[cardKey].classList.remove('hide');
        }
    }

    // Set initial state - ordering app is active by default
    cards.ordering.classList.add('is-active');
    cards.driver.classList.add('is-closed');
    cards.merchant.classList.add('is-closed');

    // Add click event listeners on featurelist containers (not entire card, so bottom section can be a link)
    featurelistContainers.ordering.addEventListener('click', () => openCard('ordering'));
    featurelistContainers.driver.addEventListener('click', () => openCard('driver'));
    featurelistContainers.merchant.addEventListener('click', () => openCard('merchant'));

    // Handle viewport resize
    let resizeTimeout;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function () {
            if (window.innerWidth >= 992) {
                // Recalculate feature list width on resize
                if (featureLists.ordering) {
                    // Temporarily remove fixed width to get natural width
                    featureLists.ordering.style.width = '';
                    featureLists.ordering.style.minWidth = '';
                    featureLists.ordering.style.maxWidth = '';

                    const newWidth = featureLists.ordering.offsetWidth;
                    Object.values(featureLists).forEach(list => {
                        if (list) {
                            list.style.width = newWidth + 'px';
                            list.style.minWidth = newWidth + 'px';
                            list.style.maxWidth = newWidth + 'px';
                        }
                    });
                }
            }
        }, 150);
    });
});
