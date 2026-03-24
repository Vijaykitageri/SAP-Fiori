sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"bookscapmui/test/integration/pages/BookSetList",
	"bookscapmui/test/integration/pages/BookSetObjectPage"
], function (JourneyRunner, BookSetList, BookSetObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('bookscapmui') + '/test/flpSandbox.html#bookscapmui-tile',
        pages: {
			onTheBookSetList: BookSetList,
			onTheBookSetObjectPage: BookSetObjectPage
        },
        async: true
    });

    return runner;
});

