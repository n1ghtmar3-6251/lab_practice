Java.perform(function () {

    var C0002c = Java.use("sg.vantagepoint.a.c");
    C0002c["a"].implementation = function () {
        let ret1 = this.a();
        return false;
    };

    var C0005a = Java.use("sg.vantagepoint.uncrackable1.a");
    C0005a["a"].implementation = function (str) {
        let result = this["a"](str);
        return true;
    };

});
