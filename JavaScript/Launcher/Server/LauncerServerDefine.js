"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LauncherServerDefine = void 0;
class LauncherServerDefine {
    static GetServerLimitConfig(e) {
        return 0 === this.lff.size && (this.lff.set("America", this._ff), this.lff.set("Asia", this.uff), this.lff.set("Europe", this.cff), this.lff.set("HMT", this.dff), this.lff.set("SEA", this.mff)), this.lff.get(e) ?? []
    }
}(exports.LauncherServerDefine = LauncherServerDefine).DEFAULTSERVERREGION = "America", LauncherServerDefine.SEASERVER = "SEA", LauncherServerDefine.CNSERVERNAME = "Default", LauncherServerDefine.DEFAULTPING = 9999, LauncherServerDefine.ICMP_TIME_OUT = 2, LauncherServerDefine.lff = new Map, LauncherServerDefine._ff = new Array("ar", "bo", "br", "ca", "cl", "co", "cr", "ec", "sv", "gt", "hn", "mx", "ni", "pa", "py", "pe", "us", "uy"), LauncherServerDefine.uff = new Array("jp", "kr"), LauncherServerDefine.cff = new Array("at", "bh", "be", "bg", "hr", "cy", "cz", "dk", "fi", "fr", "de", "gr", "hu", "is", "ie", "il", "it", "kw", "lb", "lu", "mt", "nl", "no", "om", "pl", "pt", "qa", "ro", "ru", "sa", "sk", "si", "za", "es", "se", "ch", "tr", "ua", "ae", "gb"), LauncherServerDefine.dff = new Array("tw", "hk"), LauncherServerDefine.mff = new Array("au", "nz", "in", "id", "my", "sg", "th");
//# sourceMappingURL=LauncerServerDefine.js.map