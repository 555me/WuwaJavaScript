"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BubbleBarrierUtils = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
class BubbleBarrierUtils
{
    static ParseBubbleColor(e)
    {
        switch (e)
        {
            case "red":
                return 0;
            case "blue":
                return 1;
            case "green":
                return 2;
            case "black":
                return 3;
            case "core":
                return 4;
            default:
                return 3
        }
    }
    static PackKey(e, r, t)
    {
        return e + 32 | r + 32 << 6 | t + 32 << 12
    }
    static UnpackX(e)
    {
        return (63 & e) - 32
    }
    static UnpackY(e)
    {
        return (e >> 6 & 63) - 32
    }
    static UnpackZ(e)
    {
        return (e >> 12 & 63) - 32
    }
    static IsValidCoord(e, r, t)
    {
        return 0 == (e + r + t & 1)
    }
    static LoadLevelJson(e)
    {
        var r = (0, puerts_1.$ref)("");
        if (UE.KuroStaticLibrary.LoadFileToString(r, e)) try
        {
            return JSON.parse((0, puerts_1.$unref)(r))
        }
        catch
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[BubbleBarrier] 关卡 JSON 解析失败", ["path", e])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[BubbleBarrier] 关卡 JSON 读取失败", ["path", e])
    }
    static PopulateWorld(e, r, t)
    {
        var a = r.Core ?? [0, 0, 0];
        e.Reset(t, a[0], a[1], a[2]);
        let o = !1;
        for (const c of r.Cells)
        {
            var s, [i, l, u] = c.Coord;
            BubbleBarrierUtils.IsValidCoord(i, l, u) ? (4 === (s = BubbleBarrierUtils.ParseBubbleColor(c.Color)) && (o = !0), e.Add(i, l, u, s)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[BubbleBarrier] 跳过非法格", ["coord", c.Coord])
        }
        o || e.Add(a[0], a[1], a[2], 4)
    }
    static Settle(e, r, t, a, o, s, i)
    {
        s.MatchCount = 0;
        s.DisconnectCount = 0;
        r = e.Add(r, t, a, o); -
        1 !== r && (i.OnBubbleAttached(r), (t = e.FloodFillMatch(r)) >= CommonDefine_1.THREE && (s.MatchCount = t, i.RemoveBatch(e.MatchResult, e.MatchDepth, t, 0)), 0 < (a = e.CollectDisconnected())) && (s.DisconnectCount = a, i.RemoveBatch(e.DisconnectResult, void 0, a, 1));
        s.RemainCount = e.RemainNonCoreCount
    }
    static SortSlotsDesc(t, a, e)
    {
        for (let r = 1; r < e; r++)
        {
            var o = t[r];
            s = a ? a[r] : 0;
            let e = r - 1;
            for (; 0 <= e && t[e] < o;) t[e + 1] = t[e], a && (a[e + 1] = a[e]), e--;
            t[e + 1] = o, a && (a[e + 1] = s)
        }
    }
}
exports.BubbleBarrierUtils = BubbleBarrierUtils;
//# sourceMappingURL=BubbleBarrierUtils.js.map
