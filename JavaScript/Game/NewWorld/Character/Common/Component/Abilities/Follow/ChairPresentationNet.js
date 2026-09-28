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
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
FollowUtils_1 = require("./FollowUtils");
IFollow_1 = require("./IFollow");
class ChairPresentationNet
{
    static OCM(e, t)
    {
        return e + ":" + t
    }
    static SendChairPresentationPush(e, t, o, r)
    {
        var i = Protocol_1.Aki.Protocol.SfM.create();
        i.F4n = MathUtils_1.MathUtils.NumberToLong(e), (i.q5n = t) && o && r && ((e = Protocol_1.Aki.Protocol.Gks.create()).X = o.X; e.Y = o.Y; e.Z = o.Z; i.P5n = e, (t = Protocol_1.Aki.Protocol.D2s.create()).Pitch = r.Pitch; t.Yaw = r.Yaw; t.Roll = r.Roll; i.g8n = t), Net_1.Net.Send(18876, i)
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
    static RemoveSnapshot(e, t)
    {
        e <= 0 || t <= 0 || this.FCM.delete(this.OCM(e, t))
    }
    static ApplyCachedPresentation(e, t, o)
    {
        e = this.FCM.get(this.OCM(e, t));
        return !!e && o.GetChairCreatureDataId() === t && (o.OnRemoteChairPresentationNotify(t, e.IsShow, e.Location, e.Rotation), !0)
    }
}
exports.ChairPresentationNet = ChairPresentationNet, (_a = ChairPresentationNet).FCM = new Map;
ChairPresentationNet.AyM = e =>
{
    if (!(e <= 0))
    {
        var t = e + ":";
        for (const o of _a.FCM.keys()) o.startsWith(t) && _a.FCM.delete(o)
    }
};
ChairPresentationNet.qCM = e =>
{
    var t;
    o = e.W5n;
    r = MathUtils_1.MathUtils.LongToNumber(e.F4n);
    o <= 0 || r <= 0 || (_a.FCM.set(_a.OCM(o, r),
    {
        IsShow: e.q5n,
        Location: e.P5n,
        Rotation: e.g8n
    }), (t = FollowUtils_1.FollowUtils.GetPlayerFollowHandler(o, IFollow_1.EPlayerFollowerHandlerType.Chair)) ? t.GetChairCreatureDataId() === r && t.OnRemoteChairPresentationNotify(r, e.q5n, e.P5n, e.g8n) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairPresentationNet] 收到椅子表现 Notify 但找不到 ChairHandler", ["PlayerId", o], ["ChairCreatureDataId", r]))
};
//# sourceMappingURL=ChairPresentationNet.js.map
