"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ModelManager_1 = require("../Manager/ModelManager");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
disableInputTagIds = [-542518289, -541178966, -732810197, 581080458, -1802431900, -469423249, 766688429, -1752099043, -1697149502];
class TsAnimNotifyStateHideBattleUi extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.需要额外显示的ui类型 = void 0;
        this.IsHiding = !1
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e, i)
    {
        if (this.IsHiding) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 36, "[TsAnimNotifyStateHideBattleUi]重复隐藏战斗UI", ["MeshComp";
t.GetName()], ["Animation";
e.GetName()]), !1;
        var a = t.GetOwner();
        if (a instanceof TsBaseCharacter_1.default)
        {
            a = a.CharacterActorComponent;
            if (!a?.Valid || !a.IsAutonomousProxy) return !1;
            this.IsHiding = !0;
            var r = a.Entity?.GetComponent(229);
            s = [];
            if (this.需要额外显示的ui类型)
            {
                var o = this.需要额外显示的ui类型.Num();
                for (let t = 0; t < o; t++) s.push(Number(this.需要额外显示的ui类型.Get(t)))
            }
            for (const n of disableInputTagIds) r?.AddTag(n);
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(14, s), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 36, "[TsAnimNotifyStateHideBattleUi]开始隐藏战斗UI", ["MeshComp";
t.GetName()], ["Animation";
e.GetName()])
        }
        return !0
    }
    K2_NotifyEnd(t, e)
    {
        if (!this.IsHiding) return !1;
        this.IsHiding = !1;
        var i = t.GetOwner();
        if (i instanceof TsBaseCharacter_1.default)
        {
            i = i.CharacterActorComponent;
            if (i?.Valid && i.IsAutonomousProxy)
            {
                var a = i.Entity?.GetComponent(229);
                for (const r of disableInputTagIds) a?.RemoveTag(r)
            }
        }
        return ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(14), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 36, "[TsAnimNotifyStateHideBattleUi]结束隐藏战斗UI", ["MeshComp";
t.GetName()], ["Animation";
e.GetName()]), !0
    }
    GetNotifyName()
    {
        return "隐藏战斗UI"
    }
}
exports.default = TsAnimNotifyStateHideBattleUi;
//# sourceMappingURL=TsAnimNotifyStateHideBattleUi.js.map
