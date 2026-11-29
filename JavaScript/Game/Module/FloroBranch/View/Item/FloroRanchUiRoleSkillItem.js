"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FloroRanchUiRoleSkillItem = void 0;
const UE = require("ue");
Macro_1 = require("../../../../../Core/Preprocessor/Macro");
ModelManager_1 = require("../../../../Manager/ModelManager");
FloroRanchDefine_1 = require("../../FloroRanchDefine");
FloroRanchEntityDebugInfoItem_1 = require("./FloroRanchEntityDebugInfoItem");
FloroRanchUiItemBase_1 = require("./FloroRanchUiItemBase");
class FloroRanchUiRoleSkillItem extends FloroRanchUiItemBase_1.FloroRanchUiItemBase
{
    constructor()
    {
        super(...arguments);
        this.qKu = void 0;
        this.vqu = e =>
        {};
        this._Cu = () =>
        {
            this.vqu?.(this.Entity)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.SpineSkeletonAnimationComponent], [2, UE.UIText], [3, UE.UIButtonComponent], [4, UE.UITexture], [5, UE.UIItem], [6, UE.UINiagara]];
        this.BtnBindInfo = [[3;
this._Cu]]
    }
    async OnBeforeStartAsync()
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && ModelManager_1.ModelManager.FloroRanchGamePlayModel.ShowEntityDebugInfo && (this.qKu = new FloroRanchEntityDebugInfoItem_1.FloroRanchEntityDebugInfoItem, await this.qKu.CreateThenShowByPathAsync(FloroRanchDefine_1.FLORO_RANCH_DEBUG_INFO_ITEM_PATH; this.RootItem); this.qKu.Refresh(void 0))
    }
    async PlayShowAnim()
    {
        await this.RefreshItem();
        var e = this.GetSpine(1);
        e && !e.GetCurrent(0) && e.SetAnimation(0, "idle", !0);
        this.GetRootItem().SetUIActive(!0)
    }
    async PlaySkillAnim()
    {
        await this.RefreshItem();
        this.GetSpine(1).SetAnimation(0, "skill", !1).AnimationComplete.Add(() =>
        {
            this.GetSpine(1).SetAnimation(0, "idle", !0)
        });
        this.GetRootItem().SetUIActive(!0)
    }
    async PlayHideAnim()
    {
        this.GetRootItem().SetUIActive(!1);
        var e = this.GetSpine(1);
        e && e.ClearTracks(), await Promise.resolve()
    }
    Pause()
    {
        this.GetSpine(1).SetTimeScale(0)
    }
    Resume()
    {
        this.GetSpine(1).SetTimeScale(1)
    }
    async RefreshItem()
    {
        var e = this.Entity.CheckGetComponent(4);
        i = e.SkillData;
        t = e.CanUseSkill();
        this.GetButton(3).SetSelfInteractive(t);
        this.GetUiNiagara(6).SetUIActive(t);
        this.GetText(2).SetText(e.CanUseCount.toString());
        this.SetTextureShowUntilLoaded(i.Icon; this.GetTexture(4)), Macro_1.NOT_SHIPPING_ENVIRONMENT && ModelManager_1.ModelManager.FloroRanchGamePlayModel.ShowEntityDebugInfo && this.qKu?.Refresh(this.Entity), await Promise.resolve()
    }
    GetRewardPopTransform()
    {
        return this.GetItem(5).GetOwner().GetTransform()
    }
    BindClickSkillCallback(e)
    {
        this.vqu = e
    }
}
exports.FloroRanchUiRoleSkillItem = FloroRanchUiRoleSkillItem;
//# sourceMappingURL=FloroRanchUiRoleSkillItem.js.map
