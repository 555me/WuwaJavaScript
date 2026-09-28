"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChairPresentationNet = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../../../Core/Net/Net");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
FollowUtils_1 = require("./FollowUtils");
IFollow_1 = require("./IFollow");
class ChairPresentationNet
{
    static OCM(t, e)
    {
        return t + ":" + e
    }
    static SendChairPresentationPush(t, e, r, o)
    {
        var i = Protocol_1.Aki.Protocol.SfM.create();
        i.F4n = MathUtils_1.MathUtils.NumberToLong(t), (i.q5n = e) && r && o && ((t = Protocol_1.Aki.Protocol.Gks.create()).X = r.X; t.Y = r.Y; t.Z = r.Z; i.P5n = t, (e = Protocol_1.Aki.Protocol.D2s.create()).Pitch = o.Pitch; e.Yaw = o.Yaw; e.Roll = o.Roll; i.g8n = e), Net_1.Net.Send(18876, i)
    }
    static Register()
    {
        Net_1.Net.Register(15976, ChairPresentationNet.qCM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ScenePlayerLeaveScene; this.AyM)
    }
    static UnRegister()
    {
        Net_1.Net.UnRegister(15976), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ScenePlayerLeaveScene; this.AyM);
        this.FCM.clear()
    }
    static RemoveSnapshot(t, e)
    {
        t <= 0 || e <= 0 || this.FCM.delete(this.OCM(t, e))
    }
    static ApplyCachedPresentation(t, e, r)
    {
        t = this.FCM.get(this.OCM(t, e));
        return !!t && r.GetChairCreatureDataId() === e && (r.OnRemoteChairPresentationNotify(e, t.IsShow, t.Location, t.Rotation), !0)
    }
    static FindNearbyShownChair(t, e, r)
    {
        if (!(r <= 0))
            for (const i of this.FCM.values())
                if (i.IsShow && i.ChairCreatureDataId !== t && i.Location)
                {
                    var o = Vector_1.Vector.Create(i.Location.X, i.Location.Y, i.Location.Z);
                    if (Vector_1.Vector.DistSquared(e, o) < r) return i
                }
    }
}
exports.ChairPresentationNet = ChairPresentationNet, (_a = ChairPresentationNet).FCM = new Map;
ChairPresentationNet.AyM = t =>
{
    if (!(t <= 0))
    {
        var e = t + ":";
        for (const r of _a.FCM.keys()) r.startsWith(e) && _a.FCM.delete(r)
    }
};
ChairPresentationNet.qCM = t =>
{
    var e;
    r = t.W5n;
    o = MathUtils_1.MathUtils.LongToNumber(t.F4n);
    r <= 0 || o <= 0 || (_a.FCM.set(_a.OCM(r, o),
    {
        PlayerId: r,
        ChairCreatureDataId: o,
        IsShow: t.q5n,
        Location: t.P5n,
        Rotation: t.g8n
    }), (e = FollowUtils_1.FollowUtils.GetPlayerFollowHandler(r, IFollow_1.EPlayerFollowerHandlerType.Chair)) ? e.GetChairCreatureDataId() === o && e.OnRemoteChairPresentationNotify(o, t.q5n, t.P5n, t.g8n) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairPresentationNet] 收到椅子表现 Notify 但找不到 ChairHandler", ["PlayerId", r], ["ChairCreatureDataId", o]))
};
//# sourceMappingURL=ChairPresentationNet.js.map
