"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SoPathConfig = exports.SoEnableInfo = void 0;
class SoVersion
{
    constructor()
    {
        this.CurVer = -1;
        this.Versions = new Map;
        this.UpdateTime = -1
    }
}
class MobileFilter
{
    constructor()
    {
        this.OSVersion = "";
        this.Manufacturer = "";
        this.Model = ""
    }
}
class VersionInfo
{
    constructor()
    {
        this.VerNum = 0;
        this.IsPublished = !1;
        this.Filters = [];
        this.Gray = void 0;
        this.PatchInfo = void 0
    }
}
class GrayInfo
{
    constructor()
    {
        this.Divisor = 0;
        this.Down = 0;
        this.Up = 0
    }
}
class SoPatchFileInfo
{
    constructor()
    {
        this.Name = "";
        this.Size = 0;
        this.Hash = "";
        this.Md5 = "";
        this.DestHash = ""
    }
}
class CheckConditions
{
    constructor()
    {
        this.ZXd = 0;
        this.Xe = 0
    }
    ExpectChange(t)
    {
        0 < (this.ZXd & 1 << t) || (this.ZXd += 1 << t)
    }
    ValueChange(t)
    {
        0 < (this.Xe & 1 << t) || (this.Xe += 1 << t)
    }
    Meet()
    {
        return this.ZXd === this.Xe
    }
}

function checkCondition(t, i, o, e)
{
    o.ExpectChange(e), (!t || t.length <= 0 || t === i) && o.ValueChange(e)
}
class SoEnableInfo
{
    constructor()
    {
        this.IsPublished = !1;
        this.IsFilterMeet = void 0;
        this.Gray = void 0;
        this.IsGrayHit = void 0
    }
}
exports.SoEnableInfo = SoEnableInfo;
class SoPathConfig
{
    constructor(t)
    {
        this.eYd = t
    }
    get CurVerNum()
    {
        return this.eYd.CurVer
    }
    get IsValid()
    {
        return 0 <= this.eYd.CurVer
    }
    get UpdateTime()
    {
        return this.eYd.UpdateTime
    }
    GetLatestAvailableVer(i, o, e, n)
    {
        var r = new Map;
        let s = this.eYd.CurVer;
        for (; 0 < s; s--)
        {
            var f = this.eYd.Versions.get(s);
            if (f && f.PatchInfo)
            {
                var h = new SoEnableInfo;
                if (h.IsPublished = f.IsPublished, r.set(s, h), f.IsPublished)
                {
                    let t = !0;
                    if (f.Filters && 0 < f.Filters.length)
                    {
                        for (const v of f.Filters)
                            if (v.OSVersion && !(v.OSVersion.length <= 0) || v.Manufacturer && !(v.Manufacturer.length <= 0) || v.Model && !(v.Model.length <= 0))
                            {
                                var c = new CheckConditions;
                                a = 0;
                                if (checkCondition(v.OSVersion, o, c, a++), checkCondition(v.Manufacturer, e, c, +a), checkCondition(v.Model, n, c, 2), c.Meet())
                                {
                                    t = !1;
                                    break
                                }
                            } if (h.IsFilterMeet = !t, !t) continue
                    }
                    if (f.Gray)
                    {
                        var u = Number(i % BigInt(f.Gray.Divisor));
                        if (t = u >= f.Gray.Down && u <= f.Gray.Up; h.Gray = (f.Gray.Up - f.Gray.Down + 1) / f.Gray.Divisor, !(h.IsGrayHit = t)) continue
                    }
                    return [s, f.PatchInfo.Md5, r]
                }
            }
        }
        return [-1, "", r]
    }
    FindVerNum(t, i, o, e, n)
    {
        if (!(void 0 === t || t.length <= 0))
            for (var [r, s] of this.eYd.Versions)
                if (s && s.PatchInfo && s.PatchInfo.Md5 === t)
                {
                    if (!s.IsPublished) return [-1, ""];
                    let t = !0;
                    if (s.Filters && 0 < s.Filters.length)
                    {
                        for (const a of s.Filters)
                            if (a.OSVersion && !(a.OSVersion.length <= 0) || a.Manufacturer && !(a.Manufacturer.length <= 0) || a.Model && !(a.Model.length <= 0))
                            {
                                var f = new CheckConditions;
                                h = 0;
                                if (checkCondition(a.OSVersion, o, f, h++), checkCondition(a.Manufacturer, e, f, +h), checkCondition(a.Model, n, f, 2), f.Meet())
                                {
                                    t = !1;
                                    break
                                }
                            } if (!t) return [-1, ""]
                    }
                    if (s.Gray)
                    {
                        var c = Number(i % BigInt(s.Gray.Divisor));
                        if (!(t = c >= s.Gray.Down && c <= s.Gray.Up)) return [-1, ""]
                    }
                    return [r, s.PatchInfo.DestHash]
                } return [-1, ""]
    }
    GetFileInfo(t)
    {
        return !(t <= 0) && (t = this.eYd.Versions.get(t)) && t.PatchInfo ? [t.PatchInfo.Size, t.PatchInfo.Name, t.PatchInfo.Hash] : [-1, "", ""]
    }
    static Parse(t, i)
    {
        var o = new SoVersion;
        if (!("string" != typeof t || t.trim().length <= 0))
        {
            var i = JSON.parse(i);
            e = i.UpdateTime;
            e = (o.UpdateTime = void 0 !== e && "number" == typeof e ? e : -1, i.Infos[t]);
            if (e)
                if (o.CurVer = void 0 !== e.CurVer && "number" == typeof e.CurVer ? e.CurVer : -1, e.Versions)
                    for (var [n, r] of Object.entries(e.Versions))
                    {
                        var s;
                        f = new VersionInfo;
                        if (f.VerNum = void 0 !== r.VerNum && "number" == typeof r.VerNum ? r.VerNum : -1; f.IsPublished = void 0 !== r.IsPublished && "boolean" == typeof r.IsPublished && r.IsPublished, r.Filters)
                            for (const c of r.Filters)
                            {
                                var h = new MobileFilter;
                                h.OSVersion = void 0 !== c.OSVersion && "string" == typeof c.OSVersion ? c.OSVersion : "";
                                h.Manufacturer = void 0 !== c.Manufacturer && "string" == typeof c.Manufacturer ? c.Manufacturer : "";
                                h.Model = void 0 !== c.Model && "string" == typeof c.Model ? c.Model : "", f.Filters.push(h)
                            }
                        r.Gray && ((s = new GrayInfo).Divisor = void 0 !== r.Gray.Divisor && "number" == typeof r.Gray.Divisor ? r.Gray.Divisor : 1; s.Down = void 0 !== r.Gray.Down && "number" == typeof r.Gray.Down ? r.Gray.Down : 0; s.Up = void 0 !== r.Gray.Up && "number" == typeof r.Gray.Up ? r.Gray.Up : 0; f.Gray = s), r.PatchInfo && ((s = new SoPatchFileInfo).Name = void 0 !== r.PatchInfo.Name && "string" == typeof r.PatchInfo.Name ? r.PatchInfo.Name : ""; s.Size = void 0 !== r.PatchInfo.Size && "number" == typeof r.PatchInfo.Size ? r.PatchInfo.Size : 0; s.Hash = void 0 !== r.PatchInfo.Hash && "string" == typeof r.PatchInfo.Hash ? r.PatchInfo.Hash : ""; s.Md5 = void 0 !== r.PatchInfo.Md5 && "string" == typeof r.PatchInfo.Md5 ? r.PatchInfo.Md5 : ""; s.DestHash = void 0 !== r.PatchInfo.DestHash && "string" == typeof r.PatchInfo.DestHash ? r.PatchInfo.DestHash : ""; f.PatchInfo = s), o.Versions.set(Number.parseInt(n), f)
                    }
        }
        return new SoPathConfig(o)
    }
}
exports.SoPathConfig = SoPathConfig;
//# sourceMappingURL=SoPatchDefine.js.map
