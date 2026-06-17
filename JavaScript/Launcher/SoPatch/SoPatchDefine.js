"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SoPathConfig = void 0;
class SoVersion {
    constructor() {
        this.CurVer = -1, this.Versions = new Map, this.UpdateTime = -1
    }
}
class MobileFilter {
    constructor() {
        this.OSVersion = "", this.Manufacturer = "", this.Model = ""
    }
}
class VersionInfo {
    constructor() {
        this.VerNum = 0, this.IsPublished = !1, this.Filters = [], this.Gray = void 0, this.PatchInfo = void 0
    }
}
class GrayInfo {
    constructor() {
        this.Divisor = 0, this.Down = 0, this.Up = 0
    }
}
class SoPatchFileInfo {
    constructor() {
        this.Name = "", this.Size = 0, this.Hash = "", this.Md5 = "", this.DestHash = ""
    }
}
class CheckConditions {
    constructor() {
        this.ZXd = 0, this.Xe = 0
    }
    ExpectChange(t) {
        0 < (this.ZXd & 1 << t) || (this.ZXd += 1 << t)
    }
    ValueChange(t) {
        0 < (this.Xe & 1 << t) || (this.Xe += 1 << t)
    }
    Meet() {
        return this.ZXd === this.Xe
    }
}

function checkCondition(t, i, o, e) {
    o.ExpectChange(e), (!t || t.length <= 0 || t === i) && o.ValueChange(e)
}
class SoPathConfig {
    constructor(t) {
        this.eYd = t
    }
    get CurVerNum() {
        return this.eYd.CurVer
    }
    get IsValid() {
        return 0 <= this.eYd.CurVer
    }
    get UpdateTime() {
        return this.eYd.UpdateTime
    }
    GetLatestAvailableVer(i, o, e, r) {
        let n = this.eYd.CurVer;
        for (; 0 < n; n--) {
            var s = this.eYd.Versions.get(n);
            if (s && s.PatchInfo && s.IsPublished) {
                let t = !0;
                if (s.Filters && 0 < s.Filters.length) {
                    for (const a of s.Filters)
                        if (a.OSVersion && !(a.OSVersion.length <= 0) || a.Manufacturer && !(a.Manufacturer
                                .length <= 0) || a.Model && !(a.Model.length <= 0)) {
                            var f = new CheckConditions,
                                h = 0;
                            if (checkCondition(a.OSVersion, o, f, h++), checkCondition(a.Manufacturer, e, f, +h),
                                checkCondition(a.Model, r, f, 2), f.Meet()) {
                                t = !1;
                                break
                            }
                        } if (!t) continue
                }
                if (s.Gray) {
                    var c = Number(i % BigInt(s.Gray.Divisor));
                    if (!(t = c >= s.Gray.Down && c <= s.Gray.Up)) continue
                }
                return [n, s.PatchInfo.Md5]
            }
        }
        return [-1, ""]
    }
    FindVerNum(t, i, o, e, r) {
        if (!(void 0 === t || t.length <= 0))
            for (var [n, s] of this.eYd.Versions)
                if (s && s.PatchInfo && s.PatchInfo.Md5 === t) {
                    if (!s.IsPublished) return [-1, ""];
                    let t = !0;
                    if (s.Filters && 0 < s.Filters.length) {
                        for (const a of s.Filters)
                            if (a.OSVersion && !(a.OSVersion.length <= 0) || a.Manufacturer && !(a.Manufacturer
                                    .length <= 0) || a.Model && !(a.Model.length <= 0)) {
                                var f = new CheckConditions,
                                    h = 0;
                                if (checkCondition(a.OSVersion, o, f, h++), checkCondition(a.Manufacturer, e, f, +
                                    h), checkCondition(a.Model, r, f, 2), f.Meet()) {
                                    t = !1;
                                    break
                                }
                            } if (!t) return [-1, ""]
                    }
                    if (s.Gray) {
                        var c = Number(i % BigInt(s.Gray.Divisor));
                        if (!(t = c >= s.Gray.Down && c <= s.Gray.Up)) return [-1, ""]
                    }
                    return [n, s.PatchInfo.DestHash]
                } return [-1, ""]
    }
    GetFileInfo(t) {
        return !(t <= 0) && (t = this.eYd.Versions.get(t)) && t.PatchInfo ? [t.PatchInfo.Size, t.PatchInfo.Name, t
            .PatchInfo.Hash
        ] : [-1, "", ""]
    }
    static Parse(t, i) {
        var o = new SoVersion;
        if (!("string" != typeof t || t.trim()
                .length <= 0)) {
            var i = JSON.parse(i),
                e = i.UpdateTime,
                e = (o.UpdateTime = void 0 !== e && "number" == typeof e ? e : -1, i.Infos[t]);
            if (e)
                if (o.CurVer = void 0 !== e.CurVer && "number" == typeof e.CurVer ? e.CurVer : -1, e.Versions)
                    for (var [r, n] of Object.entries(e.Versions)) {
                        var s, f = new VersionInfo;
                        if (f.VerNum = void 0 !== n.VerNum && "number" == typeof n.VerNum ? n.VerNum : -1, f
                            .IsPublished = void 0 !== n.IsPublished && "boolean" == typeof n.IsPublished && n
                            .IsPublished, n.Filters)
                            for (const c of n.Filters) {
                                var h = new MobileFilter;
                                h.OSVersion = void 0 !== c.OSVersion && "string" == typeof c.OSVersion ? c
                                    .OSVersion : "", h.Manufacturer = void 0 !== c.Manufacturer && "string" ==
                                    typeof c.Manufacturer ? c.Manufacturer : "", h.Model = void 0 !== c.Model &&
                                    "string" == typeof c.Model ? c.Model : "", f.Filters.push(h)
                            }
                        n.Gray && ((s = new GrayInfo)
                            .Divisor = void 0 !== n.Gray.Divisor && "number" == typeof n.Gray.Divisor ? n.Gray
                            .Divisor : 1, s.Down = void 0 !== n.Gray.Down && "number" == typeof n.Gray.Down ? n
                            .Gray.Down : 0, s.Up = void 0 !== n.Gray.Up && "number" == typeof n.Gray.Up ? n.Gray
                            .Up : 0, f.Gray = s), n.PatchInfo && ((s = new SoPatchFileInfo)
                            .Name = void 0 !== n.PatchInfo.Name && "string" == typeof n.PatchInfo.Name ? n
                            .PatchInfo.Name : "", s.Size = void 0 !== n.PatchInfo.Size && "number" == typeof n
                            .PatchInfo.Size ? n.PatchInfo.Size : 0, s.Hash = void 0 !== n.PatchInfo.Hash &&
                            "string" == typeof n.PatchInfo.Hash ? n.PatchInfo.Hash : "", s.Md5 = void 0 !== n
                            .PatchInfo.Md5 && "string" == typeof n.PatchInfo.Md5 ? n.PatchInfo.Md5 : "", s
                            .DestHash = void 0 !== n.PatchInfo.DestHash && "string" == typeof n.PatchInfo
                            .DestHash ? n.PatchInfo.DestHash : "", f.PatchInfo = s), o.Versions.set(Number
                            .parseInt(r), f)
                    }
        }
        return new SoPathConfig(o)
    }
}
exports.SoPathConfig = SoPathConfig;
//# sourceMappingURL=SoPatchDefine.js.map
