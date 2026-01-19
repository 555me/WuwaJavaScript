"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LauncherServerDefine = void 0;
class LauncherServerDefine {
    static GetServerLimitConfig(e) {
        return 0 === this._df.size && (this._df.set("America", this.udf), this._df.set("Asia", this.cdf), this._df.set("Europe", this.ddf), this._df.set("HMT", this.mdf), this._df.set("SEA", this.fdf)), this._df.get(e) ?? []
    }
}(exports.LauncherServerDefine = LauncherServerDefine).DEFAULTSERVERREGION = "America", LauncherServerDefine.SEASERVER = "SEA", LauncherServerDefine.CNSERVERNAME = "Default", LauncherServerDefine.DEFAULTPING = 9999, LauncherServerDefine.ICMP_TIME_OUT = 2, LauncherServerDefine._df = new Map, LauncherServerDefine.udf = new Array("ar", "bo", "br", "ca", "cl", "co", "cr", "ec", "sv", "gt", "hn", "mx", "ni", "pa", "py", "pe", "us", "uy"), LauncherServerDefine.cdf = new Array("jp", "kr"), LauncherServerDefine.ddf = new Array("at", "bh", "be", "bg", "hr", "cy", "cz", "dk", "fi", "fr", "de", "gr", "hu", "is", "ie", "il", "it", "kw", "lb", "lu", "mt", "nl", "no", "om", "pl", "pt", "qa", "ro", "ru", "sa", "sk", "si", "za", "es", "se", "ch", "tr", "ua", "ae", "gb"), LauncherServerDefine.mdf = new Array("tw", "hk"), LauncherServerDefine.fdf = new Array("au", "nz", "in", "id", "my", "sg", "th");
//# sourceMappingURL=LauncerServerDefine.js.map