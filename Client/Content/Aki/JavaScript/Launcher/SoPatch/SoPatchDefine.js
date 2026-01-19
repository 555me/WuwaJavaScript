"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SoPathConfig = void 0;
class SoVersion {
    constructor() {
        this.CurVer = -1, this.Versions = new Map, this.ChannelInfos = new Map, this.UpdateTime = -1
    }
}
class MobileFilter {
    constructor() {
        this.OSVersion = "", this.Manufacturer = "", this.Model = ""
    }
}
class VersionInfo {
    constructor() {
        this.VerNum = 0, this.IsPublished = !1, this.Filters = [], this.Gray = void 0
    }
}
class GrayInfo {
    constructor() {
        this.Divisor = 0, this.Down = 0, this.Up = 0
    }
}
class ChannelFileInfo {
    constructor() {
        this.Name = "", this.Size = 0, this.Hash = "", this.Md5 = ""
    }
}
class CheckConditions {
    constructor() {
        this.ZXd = 0, this.Xe = 0
    }
    ExpectChange(i) {
        0 < (this.ZXd & 1 << i) || (this.ZXd += 1 << i)
    }
    ValueChange(i) {
        0 < (this.Xe & 1 << i) || (this.Xe += 1 << i)
    }
    Meet() {
        return this.ZXd === this.Xe
    }
}

function checkCondition(i, t, o, e) {
    o.ExpectChange(e), (!i || i.length <= 0 || i === t) && o.ValueChange(e)
}
class SoPathConfig {
    constructor(i) {
        this.eYd = i
    }
    get CurVerNum() {
        return this.eYd.CurVer
    }
    get UpdateTime() {
        return this.eYd.UpdateTime
    }
    GetLatestAvailableVer(i, o, e, r, n) {
        if (!(void 0 === i || i.length <= 0)) {
            var s = this.eYd.ChannelInfos.get(i);
            if (s) {
                let t = this.eYd.CurVer;
                for (; 0 < t; t--) {
                    var f = this.eYd.Versions.get(t),
                        h = s.get(t);
                    if (f && h && f.IsPublished) {
                        let i = !0;
                        if (f.Filters && 0 < f.Filters.length) {
                            for (const v of f.Filters)
                                if (v.OSVersion && !(v.OSVersion.length <= 0) || v.Manufacturer && !(v.Manufacturer.length <= 0) || v.Model && !(v.Model.length <= 0)) {
                                    var c = new CheckConditions,
                                        a = 0;
                                    if (checkCondition(v.OSVersion, e, c, a++), checkCondition(v.Manufacturer, r, c, +a), checkCondition(v.Model, n, c, 2), c.Meet()) {
                                        i = !1;
                                        break
                                    }
                                } if (!i) continue
                        }
                        if (f.Gray) {
                            var u = Number(o % BigInt(f.Gray.Divisor));
                            if (!(i = u >= f.Gray.Down && u <= f.Gray.Up)) continue
                        }
                        return [t, h.Md5]
                    }
                }
            }
        }
        return [-1, ""]
    }
    FindVerNum(i, t, o, e, r, n) {
        if (!(void 0 === i || i.length <= 0 || void 0 === t || t.length <= 0)) {
            t = this.eYd.ChannelInfos.get(t);
            if (t)
                for (var [s, f] of t)
                    if (f.Md5 === i) {
                        f = this.eYd.Versions.get(s);
                        if (!f) return -1;
                        if (!f.IsPublished) return -1;
                        let i = !0;
                        if (f.Filters && 0 < f.Filters.length) {
                            for (const u of f.Filters)
                                if (u.OSVersion && !(u.OSVersion.length <= 0) || u.Manufacturer && !(u.Manufacturer.length <= 0) || u.Model && !(u.Model.length <= 0)) {
                                    var h = new CheckConditions,
                                        c = 0;
                                    if (checkCondition(u.OSVersion, e, h, c++), checkCondition(u.Manufacturer, r, h, +c), checkCondition(u.Model, n, h, 2), h.Meet()) {
                                        i = !1;
                                        break
                                    }
                                } if (!i) return -1
                        }
                        if (f.Gray) {
                            var a = Number(o % BigInt(f.Gray.Divisor));
                            if (!(i = a >= f.Gray.Down && a <= f.Gray.Up)) return -1
                        }
                        return s
                    }
        }
        return -1
    }
    GetFileInfo(i, t) {
        return !(i <= 0 || !t || t.length <= 0) && (t = this.eYd.ChannelInfos.get(t)) && (t = t.get(i)) ? [t.Size, t.Name, t.Hash] : [-1, "", ""]
    }
    static Parse(i, t) {
        var o = new SoVersion;
        if (!("string" != typeof i || i.trim().length <= 0)) {
            var t = JSON.parse(t),
                e = t.UpdateTime,
                t = t.Infos[i];
            if (o.CurVer = void 0 !== t.CurVer && "number" == typeof t.CurVer ? t.CurVer : -1, o.UpdateTime = void 0 !== e && "number" == typeof e ? e : -1, t.Versions)
                for (var [r, n] of Object.entries(t.Versions)) {
                    var s, f = new VersionInfo;
                    if (f.VerNum = void 0 !== n.VerNum && "number" == typeof n.VerNum ? n.VerNum : -1, f.IsPublished = void 0 !== n.IsPublished && "boolean" == typeof n.IsPublished && n.IsPublished, n.Filters)
                        for (const b of n.Filters) {
                            var h = new MobileFilter;
                            h.OSVersion = void 0 !== b.OSVersion && "string" == typeof b.OSVersion ? b.OSVersion : "", h.Manufacturer = void 0 !== b.Manufacturer && "string" == typeof b.Manufacturer ? b.Manufacturer : "", h.Model = void 0 !== b.Model && "string" == typeof b.Model ? b.Model : "", f.Filters.push(h)
                        }
                    n.Gray && ((s = new GrayInfo).Divisor = void 0 !== n.Gray.Divisor && "number" == typeof n.Gray.Divisor ? n.Gray.Divisor : 1, s.Down = void 0 !== n.Gray.Down && "number" == typeof n.Gray.Down ? n.Gray.Down : 0, s.Up = void 0 !== n.Gray.Up && "number" == typeof n.Gray.Up ? n.Gray.Up : 0, f.Gray = s), o.Versions.set(Number.parseInt(r), f)
                }
            if (t.ChannelInfos)
                for (var [c, a] of Object.entries(t.ChannelInfos))
                    if (a) {
                        var u, v, d = new Map;
                        for ([u, v] of Object.entries(a)) {
                            var l = v,
                                p = new ChannelFileInfo;
                            p.Name = void 0 !== l.Name && "string" == typeof l.Name ? l.Name : "", p.Size = void 0 !== l.Size && "number" == typeof l.Size ? l.Size : 0, p.Hash = void 0 !== l.Hash && "string" == typeof l.Hash ? l.Hash : "", p.Md5 = void 0 !== l.Md5 && "string" == typeof l.Md5 ? l.Md5 : "", d.set(Number.parseInt(u), p)
                        }
                        o.ChannelInfos.set(c, d)
                    }
        }
        return new SoPathConfig(o)
    }
}
exports.SoPathConfig = SoPathConfig;
//# sourceMappingURL=SoPatchDefine.js.map