"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LauncherServerDefine = void 0;
class LauncherServerDefine {
    static GetServerLimitConfig(e) {
        return 0 === this.Iff.size && (this.Iff.set("America", this.Tff), this.Iff.set("Asia", this.bff), this.Iff
                .set("Europe", this.Rff), this.Iff.set("HMT", this.wff), this.Iff.set("SEA", this.Lff)), this.Iff
            .get(e) ?? []
    }
}(exports.LauncherServerDefine = LauncherServerDefine)
.DEFAULTSERVERREGION = "America", LauncherServerDefine.SEASERVER = "SEA", LauncherServerDefine.CNSERVERNAME = "Default",
    LauncherServerDefine.DEFAULTPING = 9999, LauncherServerDefine.ICMP_TIME_OUT = 2, LauncherServerDefine.Iff = new Map,
    LauncherServerDefine.Tff = new Array("ar", "bo", "br", "ca", "cl", "co", "cr", "ec", "sv", "gt", "hn", "mx", "ni",
        "pa", "py", "pe", "us", "uy"), LauncherServerDefine.bff = new Array("jp", "kr"), LauncherServerDefine.Rff =
    new Array("at", "bh", "be", "bg", "hr", "cy", "cz", "dk", "fi", "fr", "de", "gr", "hu", "is", "ie", "il", "it",
        "kw", "lb", "lu", "mt", "nl", "no", "om", "pl", "pt", "qa", "ro", "ru", "sa", "sk", "si", "za", "es", "se",
        "ch", "tr", "ua", "ae", "gb"), LauncherServerDefine.wff = new Array("tw", "hk"), LauncherServerDefine.Lff =
    new Array("au", "nz", "in", "id", "my", "sg", "th");
//# sourceMappingURL=LauncerServerDefine.js.map
