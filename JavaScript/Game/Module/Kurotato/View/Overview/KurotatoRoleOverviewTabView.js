"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoRoleOverviewTabView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    UiTabSequence_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabSequence"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    KurotatoUtil_1 = require("../../KurotatoUtil"),
    KurotatoAttributePanel_1 = require("./KurotatoAttributePanel");
class KurotatoRoleOverviewTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.G1c = new KurotatoAttributePanel_1.KurotatoAttributePanel, this.vOp = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.SpineSkeletonAnimationComponent],
            [4, UE.UIText],
            [5, UE.UIVerticalLayout],
            [6, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.vOp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(5), () => new SkillInfoItem);
        var e = this.ExtraParams;
        e && this.G1c.SetSavePropertyMap(e.oNp), await Promise.all([this.MdC()]), this.oEt(e), this.U5t(e)
    }
    async MdC() {
        await this.G1c.CreateThenShowByActorAsync(this.GetItem(2)
            .GetOwner())
    }
    OnShowUiTabViewFromToggle() {
        this.GetTabBehavior(UiTabSequence_1.UiTabSequence)
            ?.PlaySequence("Switch");
        var e = this.ExtraParams;
        this.oEt(e), this.U5t(e), e ? this.G1c.SetSavePropertyMap(e.oNp) : this.G1c.SetSavePropertyMap(void 0)
    }
    oEt(e) {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig,
            r = e ? e.Q6n : ModelManager_1.ModelManager.KurotatoModel.GetRoleId(),
            r = t.GetCharacterById(r),
            i = e ? e.Ebs : ModelManager_1.ModelManager.KurotatoModel.BattleData.GetRoleLevel(),
            a = e ? e.eXp : ModelManager_1.ModelManager.KurotatoModel.BattleData.GetRoleExp(),
            e = t.GetLevelConfig(e ? e.gG_ : ModelManager_1.ModelManager.KurotatoModel.GetCurLevelId()),
            o = t.GetMaxLevel(e.ActivityId),
            n = t.GetExpByLevel(i, e.ActivityId),
            s = this.GetSprite(0);
        o <= i ? s.SetFillAmount(1) : (o = t.GetExpByLevel(i + 1, e.ActivityId), s.SetFillAmount((a - n) / (o -
                n))), this.GetText(1)
            .SetText(i.toString());
        const l = ConfigManager_1.ConfigManager.KurotatoConfig;
        t = KurotatoUtil_1.KurotatoUtil.GetItemAttrDisplayList(r.InitItemIds.flatMap(e => l
            .GetItemConfigByItemId(e)
            ?.Effect ?? [])), e = r.InitItemIds.flatMap(e => {
            e = l.GetItemConfigByItemId(e);
            return e ? [KurotatoUtil_1.KurotatoUtil.GetCardDesc(e.Desc, e.DescParams)] : []
        }), s = [...t.map(e => e.Text), ...e];
        this.vOp.RefreshByData(s)
    }
    U5t(e) {
        var e = e ? e.Q6n : ModelManager_1.ModelManager.KurotatoModel.GetRoleId(),
            t = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(e),
            e = ModelManager_1.ModelManager.KurotatoModel.GetRoleDataByKurotatoRoleId(e),
            e = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e.GetRoleSkinId());
        const r = this.GetSpine(3),
            i = r.GetOwner()
            .GetComponentByClass(UE.UIItem.StaticClass()),
            a = e.SpineParam;
        this.SetSpineAssetByPath(e.FormationSpineAtlas, e.FormationSpineSkeletonData, r)
            .then(() => {
                r.SetAnimation(0, "idle", !0), i.SetAnchorOffsetX(a[0]), i.SetAnchorOffsetY(a[1]), i
                    .SetUIItemScale(new UE.Vector(a[2], a[2], a[2]))
            }), this.GetText(4)
            .ShowTextNew(t.Name)
    }
}
exports.KurotatoRoleOverviewTabView = KurotatoRoleOverviewTabView;
class SkillInfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        var e = {
            UiText: this.GetText(0),
            ViewType: 0,
            ReportType: 12
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    Refresh(e, t, r) {
        this.GetText(0)
            .SetText(e)
    }
}
//# sourceMappingURL=KurotatoRoleOverviewTabView.js.map
