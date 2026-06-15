"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoRoleSelectPanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityFunctionalTypeA_1 = require("../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    ConditionGroupData_1 = require("../../../Activity/ConditionGroupData"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    KurotatoWeaponSmallItemGrid_1 = require("../Components/KurotatoWeaponSmallItemGrid"),
    KurotatoRoleGridItem_1 = require("./KurotatoRoleGridItem"),
    INIT_WEAPON_MAX_NUM = 4;
class KurotatoRoleSelectPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ETp = void 0, this.dFe = 0, this.yq = 0, this.Wke = [], this.B61 = void 0, this.xdC = void 0, this.I8a = void 0, this.VTp = void 0, this.BZa = void 0, this.OnCloseView = void 0, this.TTp = async i => {
            this.dFe = i;
            var t = this.Wke.findIndex(t => t === i);
            this.B61?.SelectGridProxy(t), await this.Og()
        }, this.uyi = () => {
            var t = new KurotatoRoleGridItem_1.KurotatoRoleGridItem,
                i = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(this.yq);
            return t.LimitRoleList = i.Characters, t.RecommendRoleList = i.RecommendCharacters, t.IsEndlessLevel = 3 === i.LevelGroup, t.SetToggleClickCallback(t => {
                this.TTp(t)
            }), t
        }, this.RTp = i => {
            var t = this.ETp.GetKurotatoRoleData(this.dFe),
                e = this.qF0(t),
                t = this.GF0(t),
                o = e.map(t => ({
                    CardType: 0,
                    SelectId: t,
                    IsConfigId: !0
                })),
                r = t.map(t => ({
                    CardType: 1,
                    SelectId: t,
                    IsConfigId: !0
                })),
                o = [...o, ...r],
                r = [...e, ...t];
            UiManager_1.UiManager.OpenView("KurotatoPopupWeaponDetailView", {
                Index: r.findIndex(t => t === i.Id),
                CardData: o,
                IsOutSide: !0
            })
        }, this.HTp = () => {
            const e = new KurotatoWeaponSmallItemGrid_1.KurotatoWeaponSmallItemGrid;
            return e.BindCallback((t, i) => {
                1 === i && (0 !== t.Id && this.RTp(t), e.GetItemGridExtendToggle().SetToggleState(0, !1))
            }), e
        }, this.Ryp = () => {
            var t = this.ETp.GetKurotatoRoleData(this.dFe);
            t.ArchivedData ? (t = {
                InstInfos: [t.ArchivedData],
                DefaultIndex: 0
            }, UiManager_1.UiManager.OpenView("KurotatoTabMainView", t)) : Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 71, "点击存档按钮时角色无存档数据", ["roleId", this.dFe])
        }, this.dxl = () => {
            ControllerHolder_1.ControllerHolder.KurotatoController.RequestEnterInst(this.yq, this.dFe, !1)
        }, this.xMo = () => {
            ControllerHolder_1.ControllerHolder.KurotatoController.RequestEnterInst(this.yq, this.dFe, !0)
        }, this.LTp = () => {
            var t = this.ETp.GetKurotatoRoleData(this.dFe).ConditionId,
                i = [];
            for (const r of ConfigManager_1.ConfigManager.ConditionConfig.GetGroupConditionIds(t)) {
                var e, o = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(r);
                let t = -1;
                o.AccessId && (e = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(o.AccessId), t = e.SkipName), i.push({
                    ConditionId: r,
                    ConditionTextId: o.Description,
                    IsFinished: ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(r.toString(), void 0, !1),
                    AccessId: o.AccessId,
                    AccessType: t
                })
            }
            UiManager_1.UiManager.OpenView("CommonConditionView", new ConditionGroupData_1.ConditionGroupData(t, i))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.SpineSkeletonAnimationComponent],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UILayoutBase],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIButtonComponent],
            [11, UE.UIItem],
            [12, UE.UIArtText],
            [13, UE.UITexture],
            [14, UE.UIItem],
            [15, UE.UIText],
            [16, UE.UIItem]
        ], this.BtnBindInfo = [
            [10, this.Ryp]
        ]
    }
    async OnBeforeStartAsync() {
        this.ETp = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData();
        var t = this.OpenParam,
            t = (this.yq = t.LevelId, this.B61 = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(1).GetOwner(), this.uyi), this.xdC = new GenericLayout_1.GenericLayout(this.GetLayoutBase(5), this.HTp), this.I8a = new ButtonItem_1.ButtonItem(this.GetItem(7)), this.I8a.SetFunction(this.dxl), this.VTp = new ButtonItem_1.ButtonItem(this.GetItem(8)), this.VTp.SetFunction(this.xMo), []),
            i = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(this.yq);
        this.Wke = this.ETp.GetKurotatoRoleListInLevel(i.Characters, i.RecommendCharacters), t.push(this.B61.RefreshByDataAsync(this.Wke, !0)), this.BZa = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, this.BZa.ButtonCallBack = this.LTp, t.push(this.BZa.CreateThenShowByActorAsync(this.GetItem(9).GetOwner())), await Promise.all(t), await this.TTp(this.Wke[0]), this.GetItem(11)?.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), i.Name)
    }
    async Og() {
        for (var t = this.ETp.GetKurotatoRoleData(this.dFe), i = this.GetSpine(2), e = i.GetOwner().GetComponentByClass(UE.UIItem.StaticClass()), o = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t.RealRoleSkinId), r = o.FormationSpineAtlas, s = o.FormationSpineSkeletonData, o = o.SpineParam, r = (await this.SetSpineAssetByPath(r, s, i), i.SetAnimation(0, "idle", !0), e.SetAnchorOffsetX(o[0]), e.SetAnchorOffsetY(o[1]), e.SetUIItemScale(new UE.Vector(o[2], o[2], o[2])), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t.Desc, ...t.DescParam), this.qF0(t)), s = this.GF0(t), i = r.map(t => ({
                Type: 0,
                Id: t,
                IncId: 0,
                Count: 0
            })), e = s.map(t => ({
                Type: 1,
                Id: t,
                IncId: 0,
                Count: 0
            })), n = [...i, ...e]; n.length < INIT_WEAPON_MAX_NUM;) n.push({
            Type: 0,
            Id: 0,
            IncId: 0,
            Count: 0
        });
        this.xdC?.RefreshByData(n);
        o = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(this.yq), r = 3 === o.LevelGroup, s = t.HasArchived, i = r && s, this.I8a?.SetLocalTextNew(i ? "Kurotato_Role_Selected_Restart" : "Kurotato_Role_Selected_Goto"), this.GetButton(10)?.RootUIComp.SetUIActive(i), this.VTp?.SetUiActive(i), e = 0 === o.Characters.length || o.Characters.includes(this.dFe), r = 0 < o.Characters.length && o.Characters.includes(this.dFe);
        this.GetItem(16)?.SetUIActive(r), this.I8a?.SetEnableClick(t.IsUnLock && e), this.BZa?.SetUiActive(!t.IsUnLock || !e), this.BZa?.SetButtonVisible(!t.IsUnLock && e), e ? t.IsUnLock || (s = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(t.ConditionId), this.BZa?.SetTextByTextId(s)) : this.BZa?.SetTextByTextId("Kurotato_Role_Selected_LimitRole")
    }
    qF0(t) {
        var i = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelCharacterByRoleIdAndLevelId(this.dFe, this.yq);
        return (i || t).InitWeaponIds
    }
    GF0(t) {
        var i = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelCharacterByRoleIdAndLevelId(this.dFe, this.yq);
        return i ? i.InitItemIds.filter(t => 2 === ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(t)?.Type) : t.InitItemIds
    }
}
exports.KurotatoRoleSelectPanel = KurotatoRoleSelectPanel;
//# sourceMappingURL=KurotatoRoleSelectPanel.js.map