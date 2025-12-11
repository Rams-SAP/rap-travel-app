sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/manage/travel/travelapp/test/integration/pages/TravelList",
	"com/manage/travel/travelapp/test/integration/pages/TravelObjectPage",
	"com/manage/travel/travelapp/test/integration/pages/BookingObjectPage"
], function (JourneyRunner, TravelList, TravelObjectPage, BookingObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/manage/travel/travelapp') + '/test/flp.html#app-preview',
        pages: {
			onTheTravelList: TravelList,
			onTheTravelObjectPage: TravelObjectPage,
			onTheBookingObjectPage: BookingObjectPage
        },
        async: true
    });

    return runner;
});

