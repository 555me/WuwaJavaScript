"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ModelManager_1 = require("../Manager/ModelManager");
class TsAnimNotifyStateHideBattleUi extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.需要额外显示的ui类型 = void 0, this.IsHiding = !1
    }
    Constructor() {}
    K2_NotifyBegin(e, t, a) {
        if (this.IsHiding) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 35, "[TsAnimNotifyStateHideBattleUi]重复隐藏战斗UI"), !1;
        if (e.GetOwner() instanceof TsBaseCharacter_1.default) {
            this.IsHiding = !0;
            var r = [];
            if (this.需要额外显示的ui类型) {
                var i = this.需要额外显示的ui类型.Num();
                for (let e = 0; e < i; e++) r.push(Number(this.需要额外显示的ui类型.Get(e)))
            }
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(13, r), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 35, "[TsAnimNotifyStateHideBattleUi]开始隐藏战斗UI")
        }
        return !0
    }
    K2_NotifyEnd(e, t) {
        return e.GetOwner() instanceof TsBaseCharacter_1.default && (this.IsHiding = !1, ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(13), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Battle", 35, "[TsAnimNotifyStateHideBattleUi]结束隐藏战斗UI"), !0
    }
    GetNotifyName() {
        return "隐藏战斗UI"
    }
}
exports.default = TsAnimNotifyStateHideBattleUi;
//# sourceMappingURL=TsAnimNotifyStateHideBattleUi.js.map