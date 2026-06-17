"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ShipTowerDescView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    FormationRoleSkillBranchPopView_1 = require("../../RoleUi/RoleSkill/FormationRoleSkillBranchPopView"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    ShipTowerDefine_1 = require("../ShipTowerDefine"),
    ShipTowerDescLeftPanel_1 = require("./ShipTowerDescLeftPanel"),
    ShipTowerDescTeamItem_1 = require("./ShipTowerDescTeamItem"),
    ShipTowerTeamPanel_1 = require("./ShipTowerTeamPanel");
class ShipTowerDescView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.Ns_ = void 0, this.Vs_ = void 0, this.zJa = void 0,
            this.js_ = void 0, this.Hs_ = void 0, this.Ws_ = void 0, this.Qs_ = void 0, this.$s_ = void 0, this
            .SelectedLeftRoleData = void 0, this.Ys_ = 0, this.ooc = void 0, this.zs_ = () => {
                this.Js_()
            }, this.Zs_ = () => {
                ModelManager_1.ModelManager.ShipTowerModel.OpenViewReset({
                    StageData: this.Ns_
                })
            }, this.ea_ = () => {
                this.Ns_.StartChallenge()
            }, this.ta_ = () => {
                this.Vs_?.UpdateRoleListFilter();
                var e = this.Vs_?.GetRoleIdList();
                e?.length && (this.ooc = e.find(e => ModelManager_1.ModelManager.RoleModel?.IsMainRole(e)),
                    ControllerHolder_1.ControllerHolder.RoleController.OpenRoleMainViewByParam({
                        AgentType: 0,
                        RoleIdList: e,
                        TeamPositionType: 1
                    }))
            }, this.ra_ = () => {
                this.Ns_.StartChallenge()
            }, this.oa_ = () => {
                this.Ns_.OpenViewTeamRecommend()
            }, this.SZc = () => {
                this.Ns_.ExchangeTeamData(), this.Slo();
                var e, t = this.Ns_.Id;
                let i = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .ShipTowerExchangeInstId);
                i && i.has(t) || (i ? i.add(t) : i = new Set([t]), LocalStorage_1.LocalStorage.SetPlayer(
                        LocalStorageDefine_1.ELocalStoragePlayerKey.ShipTowerExchangeInstId, i), (e =
                        new LogReportDefine_1.ShipTowerSwitch)
                    .i_inst_id = t, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e))
            }, this.mBC = () => {
                var e = this.zxC();
                e.PreferredTabIndex = this.$s_?.Index, UiManager_1.UiManager.OpenView("RoleSkillBranchPopView",
                    e)
            }, this.f9f = e => {
                this.Vs_?.RefreshRole(e), this.js_?.RefreshByData(this.Ns_.TeamDataList)
            }, this.na_ = () => {
                var e = new ShipTowerDescTeamItem_1.ShipTowerDescTeamItem;
                return e.RoleClickCallBack = this.OnRoleClick, e.BuffClickCallBack = this.aa_, e
                    .MechanismClickCallBack = this.vD_, e
            }, this.OnRoleClick = e => {
                this.$s_?.Index !== e.Index && (this.$s_ = e, this.noc()), this.ha_()
            }, this.aa_ = e => {
                ModelManager_1.ModelManager.ShipTowerModel.OpenViewBuff({
                    BuffId: e.BuffDataEdit?.Id,
                    StageId: this.Ns_.Id,
                    OperationType: 1,
                    TeamData: e,
                    OnUseBuff: this.la_
                })
            }, this.vD_ = e => {
                this.Ns_.OpenViewMonsterDesc(e.InstId)
            }, this.la_ = (e, t) => {
                t?.UseBuff(e);
                e = t?.Index ?? -1;
                this.js_?.GetScrollItemByIndex(e)
                    ?.UpdateBuff(), UiManager_1.UiManager.CloseView("ShipTowerBuffView")
            }, this._a_ = e => {
                var t, i;
                this.SelectedLeftRoleData = e, this.$s_ && (t = this.$s_.Index, e = e.GetDataId(), i =
                    ModelManager_1.ModelManager.ShipTowerModel.IsOtherTeamRoleData(e), this.$s_
                    .UpdateRoleListByModel(), i && this.Ns_.UpdateOtherTeamRoleRepeat(t, e), this.Ns_
                    .UpdateAllTeamRoleToModel(), this.js_?.RefreshByData(this.Ns_.TeamDataList), this.JxC())
            }, this.ca_ = e => {
                if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("ShipTower", 69, "OnRoleTeamSelect", [
                        "formationData", e
                    ]), this.$s_) {
                    var t, i = this.$s_.Index,
                        s = this.Ns_.TeamDataList[i];
                    for (const h of s.RoleList) ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(h
                        .RoleIdEdit) && (t = ModelManager_1.ModelManager.RoleModel.GetRoleCurrentBranchId(h
                            .RoleIdEdit), ModelManager_1.ModelManager.RoleModel
                        .SetRoleSkillBranchGamePlayCache(h.RoleIdEdit, t, "ShipTower"));
                    s.UpdateRoleListByFormationData(e), this.Ns_.UpdateOtherTeamRoleRepeat(i), this.Ns_
                        .UpdateAllTeamRoleToModel(), this.Vs_?.OnlyUpdateTeamList(), this.js_?.RefreshByData(
                            this.Ns_.TeamDataList), this.JxC()
                }
            }, this.kW_ = () => {
                this.z8_ && this.qW_()
            }, this.FG_ = e => {
                this.Ns_.Id === e && (this.$s_ && this.noc(), this.Slo())
            }, this.J8_ = e => {
                this.Ns_.Id === e && (this.z8_ && this.$s_ && (this.$s_.UpdateRoleListToRoleSelectModel(), this
                    .Ns_.UpdateOtherTeamRoleToModel(this.$s_.Index), this.Ns_.UpdateAllTeamRoleToModel()
                    ), this.Slo())
            }
    }
    get z8_() {
        return ModelManager_1.ModelManager.ShipTowerModel.IsShowLeftTeamPanel
    }
    set z8_(e) {
        ModelManager_1.ModelManager.ShipTowerModel.IsShowLeftTeamPanel = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIButtonComponent],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIButtonComponent],
            [14, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.zs_],
            [10, this.zs_],
            [6, this.oa_],
            [13, this.SZc],
            [14, this.mBC]
        ]
    }
    Es_() {
        this.Ns_ = ModelManager_1.ModelManager.ShipTowerModel.GetStageDataById(this.OpenParam.StageId), this
            .OpenParam?.ApplyTeamEditStageId ? this.Ns_.CopyTeamRoleToEdit(this.OpenParam
            .ApplyTeamEditStageId) : this.OpenParam?.IsOpenCover || this.Ns_.UpdateToEdit(), this.z8_ = !1,
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("ShipTower", 69, "ShipTowerDescView", ["DataParam", this
                .OpenParam
            ])
    }
    async OnBeforeStartAsync() {
        this.Es_(), this.zJa = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.zJa
            .SetCloseCallBack(this.CloseMe.bind(this)), this.zJa.SetHelpBtnActive(!1), this.Vs_ =
            new ShipTowerTeamPanel_1.ShipTowerTeamPanel, await this.Vs_.Init(this.GetItem(7), this.Ns_), this
            .Vs_.RoleSelectCallBack = this._a_, this.Vs_.TeamSelectCallBack = this.ca_, this.Vs_
            .RoleListUpdateCallback = this.kW_, this.Vs_.EmptyStateItem = this.tH_(), this.js_ =
            new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this.na_, this
                .GetItem(11)
                .GetOwner()), this.Hs_ = new ShipTowerDescLeftPanel_1.ShipTowerDescLeftPanel, await this.Hs_
            .Init(this.GetItem(1), this.Ns_), this.Ws_ = new ButtonItem_1.ButtonItem(this.GetButton(4)
                ?.RootUIComp), this.Qs_ = new ButtonItem_1.ButtonItem(this.GetButton(5)
                ?.RootUIComp), this.ua_()
    }
    OnStart() {
        this.bA_(), ModelManager_1.ModelManager.RoleModel.StartGamePlayRoleEdit("ShipTower");
        for (const e of this.Ns_.TeamDataList)
            for (const t of e.RoleList) ModelManager_1.ModelManager.RoleModel.SetRoleSkillBranchGamePlayCache(t
                .RoleId, t.SkillBranchId, "ShipTower")
    }
    bA_() {
        this.OpenParam?.IsOpenCover && ModelManager_1.ModelManager.ShipTowerModel.OpenViewCover({
            StageData: this.Ns_
        })
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShipTowerStageUpdate, this.FG_), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.ShipTowerSureResetStage, this.FG_), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.ShipTowerSureCoverChallenge, this.FG_), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.ShipTowerTeamRecommendApplyFinish, this.J8_),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged, this.f9f)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ShipTowerStageUpdate, this.FG_), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.ShipTowerSureResetStage, this.FG_), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.ShipTowerSureCoverChallenge, this.FG_), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.ShipTowerTeamRecommendApplyFinish, this.J8_),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged, this
                .f9f)
    }
    OnBeforeShow() {
        this.ooc && ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId() !== this.ooc && (this.ooc =
                void 0, this.Ns_.UpdateMainRoleToEdit(), this.noc(), this.Vs_?.UpdateRoleListByMainRoleChange()
                ), this.Slo(), this.Ns_.ProtoIsPassed || this.PlaySequence("Tips")
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.ShipTowerModel.ChallengeStageData !== this.Ns_ && this.Ns_?.UpdateToEdit()
    }
    Slo() {
        this.ua_(), this.js_?.RefreshByData(this.Ns_.TeamDataList, void 0, !0), this.z8_ ? this.ha_() : this
            .Js_(), this.JxC()
    }
    ua_() {
        var e = this.Ns_.CanReset();
        this.Ys_ = e ? 1 : 0
    }
    zxC() {
        var e = new FormationRoleSkillBranchPopView_1.RoleSkillBranchPopViewParams;
        return e.Load(this.Ns_.TeamDataList.map(e => e.GetUseRoleList()
            .map(e => e.RoleIdEdit))), e
    }
    ZxC() {
        return this.Ns_.TeamDataList.some(e => e.GetUseRoleList()
            .some(e => 0 < e.RoleIdEdit && ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(e
                .RoleIdEdit)))
    }
    JxC() {
        var e = this.ZxC();
        this.GetButton(14)
            ?.RootUIComp.SetUIActive(e)
    }
    ha_() {
        this.z8_ || this.PlaySequence("Team"), this.z8_ = !0, this.Hs_?.SetActive(!1), this.Vs_
            ?.UpdateViewAndShow(this.$s_), this.qW_(), this.ma_(this.Qs_, this.Ys_, this.Ns_.IsUnLocked()), this
            .da_(!0)
    }
    qW_() {
        this.ma_(this.Ws_, 3, !!this.Vs_?.GetRoleIdList()
            .length)
    }
    Js_() {
        this.z8_ = !1, this.Vs_?.SetActive(!1), this.Hs_?.UpdateViewAndShow(this.Ns_), this.ma_(this.Ws_, 2,
                this.Ns_.CanReset()), this.ma_(this.Qs_, this.Ys_, this.Ns_.IsUnLocked()), this.da_(!1), this
            .tH_()
            ?.SetUIActive(!1)
    }
    da_(e) {
        this.GetItem(8)
            ?.SetUIActive(e), this.GetItem(9)
            ?.SetUIActive(e), this.$s_ && (e ? this.cq_() : this.wA_()
                ?.SetTeamToggleIsSelect(!1))
    }
    tH_() {
        return this.GetItem(12)
    }
    cq_() {
        this.Ns_.TeamDataList.forEach((e, t) => {
            t !== this.$s_?.Index && (this.js_?.GetScrollItemByIndex(t))
                ?.SetTeamToggleIsSelect(!1)
        })
    }
    wA_() {
        var e;
        if (this.$s_) return e = this.$s_.Index, this.js_?.GetScrollItemByIndex(e)
    }
    noc() {
        this.$s_ && (this.$s_.UpdateRoleListToRoleSelectModel(), this.Ns_.UpdateCurSelectTeamIndex(this.$s_
                .Index), this.Ns_.UpdateOtherTeamRoleToModel(this.$s_.Index), this.Ns_
            .UpdateAllTeamRoleToModel())
    }
    ma_(e, t, i = !0) {
        if (e.SetActive(i), i) switch (t) {
            case 3:
                this.uq_(e, ShipTowerDefine_1.shipTowerTextKey.RoleDetail), e.SetFunction(this.ta_);
                break;
            case 0:
                this.uq_(e, ShipTowerDefine_1.shipTowerTextKey.StartChallenge), e.SetFunction(this.ea_);
                break;
            case 2:
                this.uq_(e, ShipTowerDefine_1.shipTowerTextKey.Reset), e.SetFunction(this.Zs_);
                break;
            case 1:
                this.uq_(e, ShipTowerDefine_1.shipTowerTextKey.AgainChallenge), e.SetFunction(this.ra_)
        }
    }
    uq_(e, t) {
        t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(t, t);
        e.SetText(t)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        switch (e[0]) {
            case "TabCompRight":
                return this.Vs_?.GetGuideUiItemAndUiItemForShowEx(e);
            case "Desc":
            case "Item":
            case "TeamAndItem":
            case "TeamAndItemOuter":
                return 2 !== e.length || isNaN(Number(e[1])) ? void 0 : (this.js_?.GetScrollItemByIndex(Number(
                        e[1])))
                    ?.GetGuideUiItemAndUiItemForShowEx(e)
        }
    }
}
exports.ShipTowerDescView = ShipTowerDescView;
//# sourceMappingURL=ShipTowerDescView.js.map
