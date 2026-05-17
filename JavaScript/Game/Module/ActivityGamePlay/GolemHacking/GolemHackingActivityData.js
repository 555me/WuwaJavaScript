"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingActivityData = void 0;
const GolemCrackById_1 = require("../../../../Core/Define/ConfigQuery/GolemCrackById"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    PublicUtil_1 = require("../../../Common/PublicUtil"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ActivityData_1 = require("../../Activity/ActivityData"),
    GolemHackingGameDefine_1 = require("./GolemHackingGameDefine");
class GolemHackingActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.LevelGroup = new Map, this.LevelUnlock = new Map, this.LevelInfo = new Map
    }
    OnInit(t) {
        t = t.LIp;
        void 0 !== t && this.UpdateLevelInfo(t.bIp)
    }
    PhraseEx(t) {
        t = t.LIp;
        void 0 !== t && this.UpdateLevelInfo(t.bIp)
    }
    GetExDataRedPointShowState() {
        return this.CheckRedDot()
    }
    GetExDataFinishShowState() {
        var [t, e] = this.GetGroupProgressState();
        return t === e
    }
    UpdateLevelInfo(t) {
        for (const i of t) {
            var e, o;
            this.LevelInfo.has(i.s5n) ? ((e = this.LevelInfo.get(i.s5n)).UnlockTime = this.X3C(i.yzs), e.State = i.Y4n) : (e = GolemCrackById_1.configGolemCrackById.GetConfig(i.s5n), o = {
                LevelId: i.s5n,
                UnlockTime: this.X3C(i.yzs),
                UnlockId: e.UnlockId,
                State: i.Y4n
            }, this.LevelInfo.set(i.s5n, o), o = e.Group, this.LevelGroup.has(o) || this.LevelGroup.set(o, {
                Group: o,
                LevelGroup: []
            }), this.LevelGroup.get(o).LevelGroup.push(i.s5n), e.UnlockId !== i.s5n && (this.LevelUnlock.has(e.UnlockId) || this.LevelUnlock.set(e.UnlockId, []), this.LevelUnlock.get(e.UnlockId).push(i.s5n)))
        }
    }
    X3C(t) {
        return MathUtils_1.MathUtils.LongToNumber(t)
    }
    OnLevelClear(t) {
        var e = this.LevelUnlock.get(t);
        const o = this.LevelInfo.get(t);
        if (o.State = Protocol_1.Aki.Protocol.PIp.Proto_GolemCrackFinished, e)
            for (const i of e) {
                const o = this.LevelInfo.get(i);
                o.State === Protocol_1.Aki.Protocol.PIp.Proto_GolemCrackLocked && o.UnlockTime <= TimeUtil_1.TimeUtil.GetServerTime() && (o.State = Protocol_1.Aki.Protocol.PIp.Proto_GolemCrackUnlocked)
            }
    }
    GetGroupProgressState() {
        let t = !0,
            e = 0,
            o = 0;
        for (var [i, r] of this.LevelGroup)
            if (i !== GolemHackingGameDefine_1.GOLEM_HACKING_BONUS_LEVEL_GROUP_ID) {
                o += r.LevelGroup.length;
                for (const a of r.LevelGroup) {
                    var n = this.LevelInfo.get(a);
                    e += n.State === Protocol_1.Aki.Protocol.PIp.Proto_GolemCrackFinished ? 1 : 0, n.State !== Protocol_1.Aki.Protocol.PIp.Proto_GolemCrackFinished && (t = !1)
                }
            } if (0 < o && t) {
            var l = this.LevelGroup.get(GolemHackingGameDefine_1.GOLEM_HACKING_BONUS_LEVEL_GROUP_ID);
            if (l) {
                o += l.LevelGroup.length;
                for (const c of l.LevelGroup) {
                    var s = this.LevelInfo.get(c);
                    e += s.State === Protocol_1.Aki.Protocol.PIp.Proto_GolemCrackFinished ? 1 : 0
                }
            }
        }
        return [e, o]
    }
    GetGroupState(t) {
        let e = 0,
            o = 0;
        t = this.LevelGroup.get(t);
        for (const r of t.LevelGroup) {
            var i = this.LevelInfo.get(r);
            e += i.State === Protocol_1.Aki.Protocol.PIp.Proto_GolemCrackFinished ? 1 : 0, o += i.State === Protocol_1.Aki.Protocol.PIp.Proto_GolemCrackLocked ? 1 : 0
        }
        return e === t.LevelGroup.length ? [2, e, e] : o === t.LevelGroup.length ? [0, o, o] : [1, e, t.LevelGroup.length]
    }
    GetLevelGroupList() {
        var t, e, o, i = [];
        let r = !0;
        for ([t, e] of this.LevelGroup)
            if (t !== GolemHackingGameDefine_1.GOLEM_HACKING_BONUS_LEVEL_GROUP_ID) {
                i.push(e);
                for (const n of e.LevelGroup) this.LevelInfo.get(n).State !== Protocol_1.Aki.Protocol.PIp.Proto_GolemCrackFinished && (r = !1)
            } return r && (o = this.LevelGroup.get(GolemHackingGameDefine_1.GOLEM_HACKING_BONUS_LEVEL_GROUP_ID), i.push(o)), i.sort((t, e) => t.Group - e.Group), i
    }
    GetGroupLevels(t) {
        return this.LevelGroup.get(t)
    }
    GetGroupLockTxt(t) {
        t = this.LevelGroup.get(t).LevelGroup[0], t = this.LevelInfo.get(t);
        if (TimeUtil_1.TimeUtil.GetServerTime() >= t.UnlockTime) {
            const o = PublicUtil_1.PublicUtil.GetConfigTextByKey("IntrusionProtocolActivity_Locked");
            return [!1, o]
        }
        var e = PublicUtil_1.PublicUtil.GetConfigTextByKey("IntrusionProtocolActivity_NotOpened");
        const o = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(t.UnlockTime, e);
        return [!0, o]
    }
    GetGroupLockTips(t) {
        t = this.LevelGroup.get(t).LevelGroup[0], t = this.LevelInfo.get(t);
        if (TimeUtil_1.TimeUtil.GetServerTime() >= t.UnlockTime) {
            const o = PublicUtil_1.PublicUtil.GetConfigTextByKey("IntrusionProtocolActivity_LockedTips");
            void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(o)
        } else {
            var e = PublicUtil_1.PublicUtil.GetConfigTextByKey("IntrusionProtocolActivity_NotOpenedTips");
            const o = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(t.UnlockTime, e);
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(o)
        }
    }
    GetLevelInfo(t) {
        return this.LevelInfo.get(t)
    }
    CheckRedDot() {
        for (var [t] of this.LevelGroup)
            if (this.CheckGroupRedDot(t)) return !0;
        return !1
    }
    CheckGroupRedDot(t) {
        t = this.LevelGroup.get(t);
        if (t)
            for (const e of t.LevelGroup)
                if (this.CheckLevelRedDot(e)) return !0;
        return !1
    }
    CheckLevelRedDot(t) {
        if (this.LevelInfo.get(t)?.State === Protocol_1.Aki.Protocol.PIp.Proto_GolemCrackLocked) return !1;
        t = GolemCrackById_1.configGolemCrackById.GetConfig(t);
        if (!t) return !1;
        var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_GolemCrack);
        for (const o of t.ConfigIds)
            if (void 0 !== e.Get(o)) return !1;
        return !0
    }
}
exports.GolemHackingActivityData = GolemHackingActivityData;
//# sourceMappingURL=GolemHackingActivityData.js.map