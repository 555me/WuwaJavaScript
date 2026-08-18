"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GolemHackingActivityData = void 0;
const GolemCrackById_1 = require("../../../../Core/Define/ConfigQuery/GolemCrackById");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
PublicUtil_1 = require("../../../Common/PublicUtil");
TimeUtil_1 = require("../../../Common/TimeUtil");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ActivityData_1 = require("../../Activity/ActivityData");
GolemHackingGameDefine_1 = require("./GolemHackingGameDefine");
class GolemHackingActivityData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.LevelGroup = new Map;
        this.LevelUnlock = new Map;
        this.LevelInfo = new Map;
        this.CurrentConfigId = void 0
    }
    OnInit(t)
    {
        t = t.TRp;
        void 0 !== t && this.UpdateLevelInfo(t.RRp)
    }
    PhraseEx(t)
    {
        t = t.TRp;
        void 0 !== t && this.UpdateLevelInfo(t.RRp)
    }
    GetExDataRedPointShowState()
    {
        return this.CheckRedDot()
    }
    GetExDataFinishShowState()
    {
        var [t, o] = this.GetGroupProgressState();
        return t === o
    }
    GetCurrentId()
    {
        return this.CurrentConfigId
    }
    SetCurrentId(t)
    {
        this.CurrentConfigId = t
    }
    UpdateLevelInfo(t)
    {
        for (const r of t)
        {
            var o, e;
            this.LevelInfo.has(r.s5n) ? ((o = this.LevelInfo.get(r.s5n)).UnlockTime = this.X3C(r.yzs); o.State = r.Y4n) : (o = GolemCrackById_1.configGolemCrackById.GetConfig(r.s5n); e = {
                LevelId: r.s5n,
                UnlockTime: this.X3C(r.yzs),
                UnlockId: o.UnlockId,
                State: r.Y4n
            }; this.LevelInfo.set(r.s5n, e); e = o.Group; this.LevelGroup.has(e) || this.LevelGroup.set(e,
            {
                Group: e,
                LevelGroup: []
            }); this.LevelGroup.get(e).LevelGroup.push(r.s5n), o.UnlockId !== r.s5n && (this.LevelUnlock.has(o.UnlockId) || this.LevelUnlock.set(o.UnlockId, []); this.LevelUnlock.get(o.UnlockId).push(r.s5n)))
        }
    }
    X3C(t)
    {
        return MathUtils_1.MathUtils.LongToNumber(t)
    }
    OnLevelClear(t)
    {
        var o = this.LevelUnlock.get(t);
        const e = this.LevelInfo.get(t);
        if (e.State = Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackFinished, o)
            for (const r of o)
            {
                const e = this.LevelInfo.get(r);
                e.State === Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackLocked && e.UnlockTime <= TimeUtil_1.TimeUtil.GetServerTime() && (e.State = Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackUnlocked)
            }
    }
    GetGroupProgressState()
    {
        let t = !0;
        o = 0;
        e = 0;
        for (var [r, i] of this.LevelGroup)
            if (r !== GolemHackingGameDefine_1.GOLEM_HACKING_BONUS_LEVEL_GROUP_ID)
            {
                e += i.LevelGroup.length;
                for (const c of i.LevelGroup)
                {
                    var n = this.LevelInfo.get(c);
                    o += n.State === Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackFinished ? 1 : 0, n.State !== Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackFinished && (t = !1)
                }
            } if (0 < e && t)
        {
            var s = this.LevelGroup.get(GolemHackingGameDefine_1.GOLEM_HACKING_BONUS_LEVEL_GROUP_ID);
            if (s)
            {
                e += s.LevelGroup.length;
                for (const a of s.LevelGroup)
                {
                    var l = this.LevelInfo.get(a);
                    o += l.State === Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackFinished ? 1 : 0
                }
            }
        }
        return [o, e]
    }
    GetGroupState(t)
    {
        let o = 0;
        e = 0;
        t = this.LevelGroup.get(t);
        for (const i of t.LevelGroup)
        {
            var r = this.LevelInfo.get(i);
            o += r.State === Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackFinished ? 1 : 0, e += r.State === Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackLocked ? 1 : 0
        }
        return o === t.LevelGroup.length ? [2, o, o] : e === t.LevelGroup.length ? [0, e, e] : [1, o, t.LevelGroup.length]
    }
    GetLevelGroupList()
    {
        var t, o, e;
        r = [];
        let i = !0;
        for ([t, o] of this.LevelGroup)
            if (t !== GolemHackingGameDefine_1.GOLEM_HACKING_BONUS_LEVEL_GROUP_ID)
            {
                r.push(o);
                for (const n of o.LevelGroup) this.LevelInfo.get(n).State !== Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackFinished && (i = !1)
            } return i && (e = this.LevelGroup.get(GolemHackingGameDefine_1.GOLEM_HACKING_BONUS_LEVEL_GROUP_ID), r.push(e)), r.sort((t, o) => t.Group - o.Group), r
    }
    GetGroupLevels(t)
    {
        return this.LevelGroup.get(t)
    }
    GetGroupLockTxt(t)
    {
        t = this.LevelGroup.get(t).LevelGroup[0];
        t = this.LevelInfo.get(t);
        if (TimeUtil_1.TimeUtil.GetServerTime() >= t.UnlockTime)
        {
            const e = PublicUtil_1.PublicUtil.GetConfigTextByKey("IntrusionProtocolActivity_Locked");
            return [!1, e]
        }
        var o = PublicUtil_1.PublicUtil.GetConfigTextByKey("IntrusionProtocolActivity_NotOpened");
        const e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(t.UnlockTime, o);
        return [!0, e]
    }
    GetGroupLockTips(t)
    {
        t = this.LevelGroup.get(t).LevelGroup[0];
        t = this.LevelInfo.get(t);
        if (TimeUtil_1.TimeUtil.GetServerTime() >= t.UnlockTime)
        {
            const e = PublicUtil_1.PublicUtil.GetConfigTextByKey("IntrusionProtocolActivity_LockedTips");
            void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(e)
        }
        else
        {
            var o = PublicUtil_1.PublicUtil.GetConfigTextByKey("IntrusionProtocolActivity_NotOpenedTips");
            const e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(t.UnlockTime, o);
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(e)
        }
    }
    GetLevelInfo(t)
    {
        return this.LevelInfo.get(t)
    }
    CheckRedDot()
    {
        var t;
        o = this.ury();
        for ([t] of this.LevelGroup)
            if ((t !== GolemHackingGameDefine_1.GOLEM_HACKING_BONUS_LEVEL_GROUP_ID || o) && this.CheckGroupRedDot(t)) return !0;
        return !1
    }
    ury()
    {
        for (var [t, o] of this.LevelGroup)
            if (t !== GolemHackingGameDefine_1.GOLEM_HACKING_BONUS_LEVEL_GROUP_ID)
                for (const e of o.LevelGroup)
                    if (this.LevelInfo.get(e).State !== Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackFinished) return !1;
        return !0
    }
    CheckGroupRedDot(t)
    {
        t = this.LevelGroup.get(t);
        if (t)
            for (const o of t.LevelGroup)
                if (this.CheckLevelRedDot(o)) return !0;
        return !1
    }
    CheckLevelRedDot(t)
    {
        if (this.LevelInfo.get(t)?.State === Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackLocked) return !1;
        t = GolemCrackById_1.configGolemCrackById.GetConfig(t);
        if (!t) return !1;
        var o = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_GolemCrack);
        for (const e of t.ConfigIds)
            if (void 0 !== o.Get(e)) return !1;
        return !0
    }
    CheckIsUnlockWhenTimeUnlock(t)
    {
        for (const r of this.LevelGroup.get(t).LevelGroup)
            for (var [o, e] of this.LevelUnlock) e.includes(r) && this.LevelInfo.get(o).State === Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackFinished && (this.LevelInfo.get(r).State = Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackUnlocked)
    }
}
exports.GolemHackingActivityData = GolemHackingActivityData;
//# sourceMappingURL=GolemHackingActivityData.js.map
