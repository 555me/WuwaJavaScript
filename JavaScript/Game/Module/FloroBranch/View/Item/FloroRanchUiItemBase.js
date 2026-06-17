"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchUiItemBase = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
FloroRanchDefine_1 = require("../../FloroRanchDefine");
class FloroRanchUiItemBase extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Entity = void 0;
        this.CanBindEntity = !0;
        this.OnEntityChangedCallback = i =>
        {}
    }
    GetEntity()
    {

        return this.Entity
    }
    BindData(i)
    {

        this.CanBindEntity ? (this.Entity = i; this.CanBindEntity = !1; this.OnEntityChangedCallback?.(i.GetPoint())) : Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58; this.constructor.name + " 已经绑定了数据", ["entity", i.Info()])
    }
    UnbindData()
    {

        var i;
        this.Entity && (i = this.Entity.GetPoint(); this.Entity = void 0; this.CanBindEntity = !0; this.OnEntityChangedCallback?.(i))
    }
    async ShowUiItem()
    {}
    async HideUiItem()
    {}
    async RefreshItem()
    {}
    async PlayShowAnim()
    {}
    async PlayNormalAnim()
    {}
    async PlayHideAnim()
    {}
    Pause()
    {}
    Resume()
    {}
    async MoveToItem(i)
    {}
    async MoveToOriginalPosition()
    {}
    MoveToOriginalPositionImmediate()
    {}
    GetRewardPopTransform()
    {}
    async PlayEatAnim()
    {}
    async PlayBeEatAnim()
    {}
    async PlaySacrificeAnim()
    {}
    async PlayFusionHideAnim()
    {}
    async PlayFusionShowAnim()
    {}
    async PlayEvolveUpAnim()
    {}
    async PlaySkillAnim()
    {}
    ShowCoinNiagara(i)
    {}
    ResetLayer()
    {

        var i = this.Entity?.CheckGetComponent(0).Point ?? -1;
        this.GetOriginalItem().SetHierarchyIndex(i)
    }
    SetLayerTop()
    {

        this.GetOriginalItem().SetHierarchyIndex(FloroRanchDefine_1.FLORO_RANCH_CARD_ITEM_MAX_HIERACHY)
    }
    BindEntityChangedCallback(i)
    {

        this.OnEntityChangedCallback = i
    }
}
exports.FloroRanchUiItemBase = FloroRanchUiItemBase;
//# sourceMappingURL=FloroRanchUiItemBase.js.map
