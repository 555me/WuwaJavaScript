"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BattleSkillExtraEffectItem = void 0;
const UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class BattleSkillExtraEffectItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.TargetVisible = !1;
        this.ExtraEffectDuration = 0;
        this.EffectType = 0
    }
    SetEffectType(t)
    {

        this.EffectType = t
    }
    GetEffectType()
    {

        return this.EffectType
    }
    Init(t)
    {}
    SetComponentActive(t)
    {

        this.TargetVisible = t;
        this.InAsyncLoading() || this.SetActive(t)
    }
    Refresh(t)
    {

        this.ExtraEffectDuration = t;
        this.InAsyncLoading() || this.OnRefresh()
    }
    OnRefresh()
    {}
    OnStart()
    {

        this.TargetVisible && this.Show()
    }
    OnBeforeShow()
    {

        this.OnRefresh()
    }
    Stop()
    {}
}
exports.BattleSkillExtraEffectItem = BattleSkillExtraEffectItem;
//# sourceMappingURL=BattleSkillExtraEffectItem.js.map
