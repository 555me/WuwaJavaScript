"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRoleInfoPanel = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    RoleTagMediumIconItem_1 = require("../../../../../RoleUi/RoleTag/RoleTagMediumIconItem"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerRoleInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickConfirm = void 0, this.ESc = void 0, this.jlo = void 0, this.jdf = void 0, this.dFe = 0, this.mqu = () => {
            var e = new RoleSkillItem;
            return e.SetToggleCallback(this.Rrf), e
        }, this.Rrf = e => {
            this.jlo?.SelectGridProxyByKey(e);
            var i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(e),
                t = (this.GetText(5)?.ShowTextNew(i.SkillName), ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTypeNameLocalText(i.SkillType)),
                t = (this.GetText(6)?.SetText(t), ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(this.dFe)),
                a = ModelManager_1.ModelManager.WheelTowerModel.IsEnhanceSkill(t, e);
            this.GetText(12)?.SetUIActive(a), this.GetItem(11)?.SetUIActive(a), this.GetItem(8)?.SetUIActive(a), a ? (a = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t).Name, a = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(a), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "WheelBattleRoleInfo_StrTips", a), a = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(e).SkillType, [e, t] = ModelManager_1.ModelManager.WheelTowerModel.GetRoleSkillEnhanceDescAndParam(t, a), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), e, ...t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), i.SkillDescribe, ...i.SkillDetailNum)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), i.SkillDescribe, ...i.SkillDetailNum)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIMultiTemplateLayout],
            [2, UE.UIItem],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIScrollViewWithScrollbarComponent],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIButtonComponent],
            [18, UE.UIItem],
            [19, UE.UIItem]
        ], this.BtnBindInfo = [
            [17, () => this.OnClickConfirm?.()]
        ]
    }
    async OnBeforeStartAsync() {
        this.ESc = new GenericLayout_1.GenericLayout(this.GetMultiTemplateLayout(1), () => new RoleTagMediumIconItem_1.RoleTagMediumIconItem), this.jlo = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), this.mqu), this.jdf = new WarningTips, await this.jdf.CreateByActorAsync(this.GetItem(19).GetOwner())
    }
    OnStart() {
        this.GetItem(18)?.SetUIActive(!1), this.GetItem(16)?.SetUIActive(!1)
    }
    Refresh(e) {
        var i;
        0 !== e && (this.dFe = e, ModelManager_1.ModelManager.WheelTowerModel.TmpSelectRoleId = e, i = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e), i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i), this.GetText(0)?.ShowTextNew(i.Name), this.qSo(i), this.Twc(i), this.Prf(e), this.Arf(e))
    }
    Prf(e) {
        var i = ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(e);
        this.GetItem(13)?.SetUIActive(i), i && (i = ModelManager_1.ModelManager.WheelTowerModel.GetTemplateRoleDesc(e), this.GetText(14)?.ShowTextNew(i))
    }
    Arf(e) {
        var i = ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(e);
        if (i) this.jdf?.SetUiActive(!1);
        else if (0 < ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo.GetRoleEnergy(e)) {
            i = ModelManager_1.ModelManager.WheelTowerModel.CheckConflict(e);
            if (this.jdf?.SetUiActive(void 0 !== i), void 0 !== i) {
                let e = "";
                i.WeaponConflict && i.PhantomConflict ? e = "WheelBattleRoleInfo_WeaponAndPhantomConflict" : i.WeaponConflict ? e = "WheelBattleRoleInfo_WeaponConflict" : i.PhantomConflict && (e = "WheelBattleRoleInfo_PhantomConflict"), this.jdf?.SetTextById(e)
            }
        } else this.jdf?.SetUiActive(!1)
    }
    qSo(e) {
        var e = ModelManager_1.ModelManager.RoleModel.GetRoleTagByRoleInfo(e),
            i = void 0 !== e && 0 < e.length;
        this.ESc?.RefreshByData(e), this.ESc?.GetRootUiItem()?.SetUIActive(i)
    }
    Twc(e) {
        var i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillList(e.SkillId),
            e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e.Id);
        let t = void 0;
        if (e) {
            var a = e.GetSkillData();
            if (a && a.HasAnySkillUpgrade()) {
                t = Array.from(i);
                for (let e = 0; e < t.length; e++) {
                    var s = t[e].Id,
                        s = a.GetSkillIdAfterUpgrade(s);
                    0 < s && (t[e] = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(s))
                }
            }
        }
        t = t || i;
        const r = [];
        for (const o of CommonParamById_1.configCommonParamById.GetIntArrayConfig("DisplaySkillTypes"))
            for (const n of t)
                if (n.SkillType === o) {
                    r.push(n.Id);
                    break
                } this.jlo?.RefreshByData(r, () => {
            this.jlo.GetLayoutItemByIndex(0)?.SetSelected(!0, !0), this.Rrf(r[0])
        })
    }
}
exports.WheelTowerRoleInfoPanel = WheelTowerRoleInfoPanel;
class RoleSkillItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.wmo = 0, this.WYl = void 0, this.Bke = () => {
            this.WYl?.(this.wmo)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Bke]
        ]
    }
    Refresh(e, i, t) {
        this.wmo = e;
        var a = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(e);
        const s = this.GetSprite(1);
        s.SetUIActive(!1), this.SetSpriteByPath(a.Icon, s, !1, void 0, () => {
            s.SetUIActive(!0)
        });
        var a = ModelManager_1.ModelManager.WheelTowerModel,
            r = a.TryGetRealRoleId(a.TmpSelectRoleId),
            a = a.IsEnhanceSkill(r, e);
        this.GetItem(2)?.SetUIActive(a), this.SetSelected(i, !0)
    }
    SetToggleCallback(e) {
        this.WYl = e
    }
    GetKey(e, i) {
        return e
    }
    OnDeselected(e) {
        this.SetSelected(!1)
    }
    SetSelected(e, i = !1) {
        this.GetExtendToggle(0)?.SetToggleStateForce(e ? 1 : 0, !1, !1, i)
    }
}
class WarningTips extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetItem(0)?.SetUIActive(!1), this.GetItem(2)?.SetUIActive(!1)
    }
    SetTextById(e) {
        this.GetText(1).ShowTextNew(e)
    }
    SetText(e) {
        this.GetText(1).SetText(e)
    }
}
//# sourceMappingURL=WheelTowerRoleInfoPanel.js.map