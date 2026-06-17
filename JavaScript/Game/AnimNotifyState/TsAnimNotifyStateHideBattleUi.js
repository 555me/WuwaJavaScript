"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const UE = require("ue");
Log_1 = require("../../Core/Common/Log");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ModelManager_1 = require("../Manager/ModelManager");
disableInputTagIds = [-542518289, -541178966, -732810197, 581080458, -1802431900, -469423249, 766688429, -1752099043, -1697149502];
class TsAnimNotifyStateHideBattleUi extends UE.KuroAnimNotifyState
{

    constructor()
    {

        super(...arguments);
        this.需要额外显示的ui类型 = void 0;
        this.IsHiding = !1
    }
    Constructor()
    {}
    K2_NotifyBegin(t, e, a)
    {

        if (this.IsHiding) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 35, "[TsAnimNotifyStateHideBattleUi]重复隐藏战斗UI"), !1;
        t = t.GetOwner();
        if (t instanceof TsBaseCharacter_1.default)
        {

            t = t.CharacterActorComponent;
            if (!t?.Valid || !t.IsAutonomousProxy) return !1;
            this.IsHiding = !0;
            var r = t.Entity?.GetComponent(220);
            i = [];
            if (this.需要额外显示的ui类型)
            {

                var s = this.需要额外显示的ui类型.Num();
                for (let t = 0; t < s; t++) i.push(Number(this.需要额外显示的ui类型.Get(t)))
            }
            for (const o of disableInputTagIds) r?.AddTag(o);
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(14, i), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 35, "[TsAnimNotifyStateHideBattleUi]开始隐藏战斗UI")
        }
        return !0
    }
    K2_NotifyEnd(t, e)
    {

        t = t.GetOwner();
        if (t instanceof TsBaseCharacter_1.default)
        {

            t = t.CharacterActorComponent;
            if (!t?.Valid || !t.IsAutonomousProxy) return !1;
            this.IsHiding = !1;
            var a = t.Entity?.GetComponent(220);
            for (const r of disableInputTagIds) a?.RemoveTag(r);
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(14), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 35, "[TsAnimNotifyStateHideBattleUi]结束隐藏战斗UI")
        }
        return !0
    }
    GetNotifyName()
    {

        return "隐藏战斗UI"
    }
}
exports.default = TsAnimNotifyStateHideBattleUi;
//# sourceMappingURL=TsAnimNotifyStateHideBattleUi.js.map
