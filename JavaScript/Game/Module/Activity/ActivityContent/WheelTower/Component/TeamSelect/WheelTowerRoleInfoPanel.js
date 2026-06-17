"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRoleInfoPanel = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    TeamRoleSelectSkillBranchItem_1 = require("../../../../../RoleSelect/TeamRoleSelectSkillBranchItem"),
    RoleTagMediumIconItem_1 = require("../../../../../RoleUi/RoleTag/RoleTagMediumIconItem"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerRoleInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickConfirm = void 0, this.ESc = void 0, this.jlo = void 0, this.nmf =
            void 0, this.oBC = void 0, this.dFe = 0, this.mqu = () => {
                var e = new RoleSkillItem;
                return e.SetToggleCallback(this.Rrf), e
            }, this.Rrf = e => {
                this.jlo?.SelectGridProxyByKey(e);
                var t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(e),
                    i = (this.GetText(5)
                        ?.ShowTextNew(t.SkillName), ConfigManager_1.ConfigManager.RoleSkillConfig
                        .GetSkillTypeNameLocalText(t.SkillType)),
                    i = (this.GetText(6)
                        ?.SetText(i), ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(this.dFe)),
                    r = ModelManager_1.ModelManager.WheelTowerModel.IsEnhanceSkill(i, e);
                this.GetText(12)
                    ?.SetUIActive(r), this.GetItem(11)
                    ?.SetUIActive(r), this.GetItem(8)
                    ?.SetUIActive(r), r ? (r = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i)
                        .Name, r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r), LguiUtil_1.LguiUtil
                        .SetLocalTextNew(this.GetText(9), "WheelBattleRoleInfo_StrTips", r), r = ConfigManager_1
                        .ConfigManager.RoleSkillConfig.GetSkillConfigById(e)
                        .SkillType, [e, i] = ModelManager_1.ModelManager.WheelTowerModel
                        .GetRoleSkillEnhanceDescAndParam(i, r), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                            .GetText(10), e, ...i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), t
                            .SkillDescribe, ...t.SkillDetailNum)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this
                        .GetText(10), t.SkillDescribe, ...t.SkillDetailNum)
            }, this.$lo = () => {
                var e = Array.from(ModelManager_1.ModelManager.WheelTowerModel.TmpSelectedRoleMap.values());
                e.length <= 0 || (e = {
                    AgentType: 0,
                    SelectRoleId: e[e.length - 1],
                    RoleIdList: e,
                    Source: 1
                }, ControllerHolder_1.ControllerHolder.RoleController.OpenRoleMainViewByParam(e))
            }, this.tBC = e => {
                e = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(this.dFe, e);
                ModelManager_1.ModelManager.RoleModel.IsInGamePlayRoleEdit ? ControllerHolder_1.ControllerHolder
                    .RoleController.ModifyRoleSkillBranchInCurrentGamePlay(this.dFe, e) : ControllerHolder_1
                    .ControllerHolder.RoleController.RequestRoleSkillBranchModify(this.dFe, e)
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
            [18, UE.UIButtonComponent],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem]
        ], this.BtnBindInfo = [
            [17, () => this.OnClickConfirm?.()],
            [18, this.$lo]
        ]
    }
    async OnBeforeStartAsync() {
        this.ESc = new GenericLayout_1.GenericLayout(this.GetMultiTemplateLayout(1), () =>
                new RoleTagMediumIconItem_1.RoleTagMediumIconItem), this.jlo = new GenericLayout_1
            .GenericLayout(this.GetHorizontalLayout(3), this.mqu);
        var e = [];
        this.nmf = new WarningTips, e.push(this.nmf.CreateByActorAsync(this.GetItem(19)
                .GetOwner())), this.oBC = new TeamRoleSelectSkillBranchItem_1.TeamRoleSelectSkillBranchItem,
            this.oBC.SwitchBranchHandler = this.tBC, e.push(this.oBC.CreateByActorAsync(this.GetItem(21)
                .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.GetItem(16)
            ?.SetUIActive(!1)
    }
    Refresh(e) {
        var t;
        0 !== e && (this.dFe = e, ModelManager_1.ModelManager.WheelTowerModel.TmpSelectRoleId = e, t =
            ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e), t = ConfigManager_1
            .ConfigManager.RoleConfig.GetRoleConfig(t), this.GetText(0)
            ?.ShowTextNew(t.Name), this.qSo(t), this.Twc(t), this.Prf(e), this.Arf(e), this
        .RefreshLeftBtn(), this.C9f())
    }
    RefreshLeftBtn() {
        var e = 0 !== ModelManager_1.ModelManager.WheelTowerModel.TmpSelectedRoleMap.size;
        this.GetButton(18)
            ?.RootUIComp.SetUIActive(e)
    }
    Prf(e) {
        var t = ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(e);
        this.GetItem(13)
            ?.SetUIActive(t), t && (t = ModelManager_1.ModelManager.WheelTowerModel.GetTemplateRoleDesc(e), this
                .GetText(14)
                ?.ShowTextNew(t))
    }
    Arf(e) {
        var t = ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(e);
        if (t) this.nmf?.SetUiActive(!1);
        else if (0 < ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo.GetRoleEnergy(e)) {
            t = ModelManager_1.ModelManager.WheelTowerModel.CheckConflict(e);
            if (this.nmf?.SetUiActive(void 0 !== t), void 0 !== t) {
                let e = "";
                t.WeaponConflict && t.PhantomConflict ? e = "WheelBattleRoleInfo_WeaponAndPhantomConflict" : t
                    .WeaponConflict ? e = "WheelBattleRoleInfo_WeaponConflict" : t.PhantomConflict && (e =
                        "WheelBattleRoleInfo_PhantomConflict"), this.nmf?.SetTextById(e)
            }
        } else this.nmf?.SetUiActive(!1)
    }
    qSo(e) {
        var e = ModelManager_1.ModelManager.RoleModel.GetRoleTagByRoleInfo(e),
            t = void 0 !== e && 0 < e.length;
        this.ESc?.RefreshByData(e), this.ESc?.GetRootUiItem()
            ?.SetUIActive(t)
    }
    Twc(e) {
        var t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillList(e.SkillId),
            i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e.Id);
        let r = void 0;
        if (i) {
            var a = i.GetSkillData();
            if (a && a.HasAnySkillUpgrade()) {
                r = Array.from(t);
                for (let e = 0; e < r.length; e++) {
                    var o = r[e].Id,
                        o = a.GetSkillIdAfterUpgrade(o);
                    0 < o && (r[e] = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(o))
                }
            }
        }
        r = r || t;
        const s = [];
        i = CommonParamById_1.configCommonParamById.GetIntArrayConfig("DisplaySkillTypes");
        let n = -1;
        for (const h of i)
            for (const _ of r)
                if (_.SkillType === h) {
                    s.push(_.Id);
                    var l = ModelManager_1.ModelManager.WheelTowerModel.IsEnhanceSkill(e.Id, _.Id); - 1 === n &&
                        l && (n = s.length - 1);
                    break
                } this.jlo?.RefreshByData(s, () => {
            var e = -1 === n ? 0 : n;
            this.jlo.GetLayoutItemByIndex(e)
                ?.SetSelected(!0, !0), this.Rrf(s[e])
        })
    }
    C9f() {
        var e = this.dFe,
            t = ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(e);
        this.oBC?.SetUiActive(t), t ? (this.GetItem(20)
                .SetUIActive(!0), this.oBC?.SetActiveBranchIndex(ModelManager_1.ModelManager.RoleModel
                    .GetRoleSkillBranchIndexInCurrentGamePlay(e)), this.oBC?.RefreshIcon(e => {
                    var t = this.dFe,
                        t = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(t, e),
                        e = ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(t);
                    return e ? e.Icon : ""
                })) : this.GetItem(20)
            .SetUIActive(!1)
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
    Refresh(e, t, i) {
        this.wmo = e;
        var r = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(e);
        const a = this.GetSprite(1);
        a.SetUIActive(!1), this.SetSpriteByPath(r.Icon, a, !1, void 0, () => {
            a.SetUIActive(!0)
        });
        var r = ModelManager_1.ModelManager.WheelTowerModel,
            o = r.TryGetRealRoleId(r.TmpSelectRoleId),
            r = r.IsEnhanceSkill(o, e);
        this.GetItem(2)
            ?.SetUIActive(r), this.SetSelected(t, !0)
    }
    SetToggleCallback(e) {
        this.WYl = e
    }
    GetKey(e, t) {
        return e
    }
    OnDeselected(e) {
        this.SetSelected(!1)
    }
    SetSelected(e, t = !1) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(e ? 1 : 0, !1, !1, t)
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
        this.GetItem(0)
            ?.SetUIActive(!1), this.GetItem(2)
            ?.SetUIActive(!1)
    }
    SetTextById(e) {
        this.GetText(1)
            .ShowTextNew(e)
    }
    SetText(e) {
        this.GetText(1)
            .SetText(e)
    }
}
//# sourceMappingURL=WheelTowerRoleInfoPanel.js.map
