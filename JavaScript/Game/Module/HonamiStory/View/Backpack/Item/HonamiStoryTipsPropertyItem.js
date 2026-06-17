"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryTipsTextItem = exports.HonamiStoryTipsPropertyItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    HonamiStoryWeaponTagItem_1 = require("../../Items/HonamiStoryWeaponTagItem");
class HonamiStoryTipsPropertyItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText]
        ]
    }
    Refresh(t, e, i) {
        var r = t.PropId,
            r = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryProp(r);
        if (r) {
            var a = ConfigManager_1.ConfigManager.PropertyIndexConfig?.GetPropertyIndexName(r.PropId),
                a = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), a), ConfigManager_1.ConfigManager
                    .PropertyIndexConfig?.GetPropertyIndexIcon(r.PropId)),
                a = (this.SetTextureByPath(a, this.GetTexture(1)), t.PropertyNumber ?? r.StandardProperty);
            let e = "";
            e = r.ShowPercent ? (a / 100)
                .toFixed(1) + "%" : String(a), this.GetText(3)
                ?.SetText(e)
        }
    }
}
exports.HonamiStoryTipsPropertyItem = HonamiStoryTipsPropertyItem;
class HonamiStoryTipsRoleItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UISprite],
            [2, UE.UISprite]
        ]
    }
    OnStart() {
        this.RootItem?.SetPivot(new UE.Vector2D(0, 0))
    }
    Refresh(e) {
        var t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
        this.SetRoleIcon(t.RoleHeadIconCircle, this.GetTexture(0), e)
    }
}
class HonamiStoryTipsTextItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.It_ = void 0, this.x3_ = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    OnStart() {
        var e = {
            UiText: this.GetText(1),
            ViewType: 0,
            ReportType: 11
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    async OnBeforeStartAsync() {
        this.It_ = new HonamiStoryWeaponTagItem_1.HonamiStoryWeaponTagItem, await this.It_
            .CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), this.x3_ = new HonamiStoryTipsRoleItem, await this.x3_.CreateThenShowByActorAsync(
                this.GetItem(5)
                .GetOwner())
    }
    Refresh(e, t, i) {
        var r = e.BuffId,
            a = e.RoleId,
            r = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryBuffTemp(r),
            a = (void 0 !== a ? (this.GetItem(4)
                    ?.SetUIActive(!1), o = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(a), o =
                    ConfigManager_1.ConfigManager.RoleConfig.GetRoleName(o.Name), LguiUtil_1.LguiUtil
                    .SetLocalTextNew(this.GetText(3), "HonamiStory_TipsCharacterEffect", o), this.GetText(3)
                    ?.SetUIActive(!0), o = void 0 !== (o = ModelManager_1.ModelManager.RoleModel
                        ?.GetCorrectMainRoleConfig(a)) ? o.Id : a, this.x3_.Refresh(o)) : (this.GetText(3)
                    ?.SetUIActive(!1), this.GetItem(4)
                    ?.SetUIActive(!0), this.GetText(0)
                    ?.ShowTextNew(r.Name), e.TagId ? (this.It_?.SetUiActive(!0), this.It_.Refresh(e.TagId, !1, -
                        1)) : this.It_?.SetUiActive(!1)), ModelManager_1.ModelManager.HonamiStoryModel
                .GetSkillDescMode()),
            o = a ? r.DescSimple : r.Desc,
            e = a ? r.DescSimpleArgs : r.DescArgs;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), o, ...e)
    }
}
exports.HonamiStoryTipsTextItem = HonamiStoryTipsTextItem;
//# sourceMappingURL=HonamiStoryTipsPropertyItem.js.map
