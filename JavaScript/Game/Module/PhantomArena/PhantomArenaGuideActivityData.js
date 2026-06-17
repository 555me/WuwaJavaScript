"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaGuideActivityData = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ActivityData_1 = require("../Activity/ActivityData");
class PhantomArenaGuideActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.FRe = 0, this.THs = 0, this.lYm = 0, this.pQa = !1, this._Ym = 0
    }
    GetExDataFinishShowState() {
        var t = ModelManager_1.ModelManager.PhantomArenaModel;
        for (const i of t.GetPhantomArenaActivityData(this._Ym)
                .GetTaskMap()
                .values())
            if (i.H6n !== Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken) return !1;
        var e = t.GetPhantomArenaActivityData(this._Ym);
        for (const r of t.GetCardRewardConfigList(this._Ym))
            if (!e.GetCardRewardInfoById(r)
                .Rg1) return !1;
        return !0
    }
    GetExDataRedPointShowState() {
        return !!ModelManager_1.ModelManager.ActivityModel.IsActivityOpen(this._Ym) && ModelManager_1
            .ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityRedDot(this._Ym)
    }
    PhraseEx(t) {
        t = t.zWm;
        t && (this.FRe = t.B5n, this.THs = t.P6n, this.lYm = t.JWm, this.pQa = t.ZWm, this._Ym = t.eQm)
    }
    UpdateReceiveState(t) {
        this.pQa = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this
            .Id)
    }
    GetQuestId() {
        return this.FRe
    }
    GetDropId() {
        return this.THs
    }
    GetTargetNum() {
        return this.lYm
    }
    GetIsReceiveReward() {
        return this.pQa
    }
    GetPhantomArenaActivityId() {
        return this._Ym
    }
}
exports.PhantomArenaGuideActivityData = PhantomArenaGuideActivityData;
//# sourceMappingURL=PhantomArenaGuideActivityData.js.map
