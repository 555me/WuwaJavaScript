"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrMaterialsDeliveryInfoPanel = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ConditionGroupById_1 = require("../../../../../Core/Define/ConfigQuery/ConditionGroupById"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    WorldMapController_1 = require("../../../WorldMap/WorldMapController"),
    InfrastructureController_1 = require("../../InfrastructureController"),
    InfrastructureDefine_1 = require("../../InfrastructureDefine"),
    InfrMaterialsDeliveryConsumeItem_1 = require("./InfrMaterialsDeliveryConsumeItem"),
    InfrMaterialsDeliveryEffectItem_1 = require("./InfrMaterialsDeliveryEffectItem"),
    InfrMaterialsDeliveryLockItem_1 = require("./InfrMaterialsDeliveryLockItem");
class InfrMaterialsDeliveryInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.D4m = 0, this.U4m = 0, this.x4m = Protocol_1.Aki.Protocol.VNm.Proto_Road, this.pji = void 0, this.B4m = void 0, this.k4m = new ButtonItem_1.ButtonItem, this.q4m = new ButtonItem_1.ButtonItem, this.O4m = new ButtonItem_1.ButtonItem, this.G4m = new ButtonItem_1.ButtonItem, this.BZa = new InfrMaterialsDeliveryLockItem_1.InfrMaterialsDeliveryLockItem, this.F4m = new InfrMaterialsDeliveryLockItem_1.InfrMaterialsDeliveryLockItem, this.N4m = new InfrMaterialsDeliveryLockItem_1.InfrMaterialsDeliveryDoneItem, this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, this.V4m = !1, this.j4m = void 0, this.YYm = void 0, this.Q4m = () => {
            this.ljm()
        }, this.K4m = () => {
            this.Pkf()
        }, this.X4m = () => {
            var t;
            this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Road && (this.h5m().Status === Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusLock ? (t = CommonParamById_1.configCommonParamById.GetIntConfig("InfrTeachStageEndQuestId"), UiManager_1.UiManager.OpenView("QuestView", t)) : UiManager_1.UiManager.OpenView("QuestView", this.t5m()?.BuildQuest))
        }, this.Y4m = () => {
            this.j4m?.()
        }, this.I5t = () => {
            this.YYm?.()
        }, this.z4m = () => {
            this.V4m = !1, this.J4m()
        }, this.Z4m = () => {
            this.V4m = !0, this.J4m()
        }, this.zYm = () => {
            this.YYm?.()
        }, this.e5m = () => {}
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UISprite],
            [13, UE.UISprite],
            [14, UE.UISprite],
            [15, UE.UIText],
            [16, UE.UIItem],
            [17, UE.UIHorizontalLayout],
            [18, UE.UIItem],
            [19, UE.UIText],
            [20, UE.UIVerticalLayout],
            [21, UE.UIItem],
            [22, UE.UIText],
            [23, UE.UIItem],
            [24, UE.UIButtonComponent],
            [25, UE.UIText],
            [26, UE.UIButtonComponent],
            [27, UE.UIText],
            [28, UE.UIItem],
            [29, UE.UITexture],
            [30, UE.UIItem],
            [31, UE.UIItem],
            [32, UE.UIItem],
            [33, UE.UIButtonComponent],
            [34, UE.UIButtonComponent],
            [35, UE.UIButtonComponent],
            [36, UE.UIButtonComponent],
            [37, UE.UIText],
            [38, UE.UIText],
            [39, UE.UIItem],
            [40, UE.UISprite],
            [41, UE.UIText]
        ], this.BtnBindInfo = [
            [4, this.z4m],
            [35, this.Z4m],
            [36, this.I5t]
        ]
    }
    t5m() {
        return ConfigManager_1.ConfigManager.InfrastructureConfig.GetRoadConfigById(this.U4m)
    }
    i5m() {
        return ConfigManager_1.ConfigManager.InfrastructureConfig.GetLevelConfigById(ModelManager_1.ModelManager.InfrastructureModel.FireLevel)
    }
    r5m() {
        return this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Road ? Array.from(this.t5m().Requirement.entries()).sort((t, i) => t[0] - i[0]) : Array.from(this.i5m().Requirement.entries()).sort((t, i) => t[0] - i[0])
    }
    o5m() {
        var t, i;
        return this.x4m !== Protocol_1.Aki.Protocol.VNm.Proto_Observatory && (t = this.t5m(), this.h5m().Status === Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusProgress) ? (i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.EffectDes[0]), [StringUtils_1.StringUtils.Format(i, t.FireExpReward.toString())]) : []
    }
    eBn() {
        return (this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Road ? this.t5m() : this.i5m()).Name
    }
    n5m() {
        return this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Road ? this.h5m().Status === Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusComplete ? this.t5m().BuildDoneDes : this.t5m().Description : this.i5m().StageDescription
    }
    s5m() {
        return this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Road ? this.t5m().Length : 0
    }
    a5m() {
        return (this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Road ? this.t5m() : this.i5m()).InfoPicturePath
    }
    h5m() {
        return ModelManager_1.ModelManager.InfrastructureModel.GetRoadDataByRoadId(this.U4m)
    }
    get l5m() {
        var t = this.r5m();
        const e = ModelManager_1.ModelManager.InventoryModel;
        return t.every(([t, i]) => e.GetItemCountByConfigId(t) >= i)
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.e7a(), this._5m(), this.u5m(), this.c5m(), this.d5m(), this.m5m(), this.f5m(), this.g5m()]), this.C5m(), this.p5m()
    }
    async e7a() {
        await this.Qyi.CreateThenShowByActorAsync(this.GetItem(39).GetOwner()), await this.Qyi.SetCurrencyItemList([InfrastructureDefine_1.INFR_BATTLE_MATERIAL_ID, InfrastructureDefine_1.INFR_COLLECTION_MATERIAL_ID, InfrastructureDefine_1.INFR_QUEST_MATERIAL_ID])
    }
    C5m() {
        this.pji = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(17), () => new InfrMaterialsDeliveryConsumeItem_1.InfrMaterialsDeliveryConsumeItem)
    }
    p5m() {
        this.B4m = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(20), () => new InfrMaterialsDeliveryEffectItem_1.InfrMaterialsDeliveryEffectItem)
    }
    async _5m() {
        await this.k4m.CreateByActorAsync(this.GetButton(24).GetOwner()), this.k4m.SetFunction(this.Q4m)
    }
    async u5m() {
        await this.q4m.CreateByActorAsync(this.GetButton(26).GetOwner()), this.q4m.SetFunction(this.K4m)
    }
    async c5m() {
        await this.O4m.CreateByActorAsync(this.GetButton(33).GetOwner()), this.O4m.SetFunction(this.X4m)
    }
    async d5m() {
        await this.G4m.CreateByActorAsync(this.GetButton(34).GetOwner()), this.G4m.SetFunction(this.Y4m)
    }
    async m5m() {
        await this.BZa.CreateByActorAsync(this.GetItem(31).GetOwner())
    }
    async g5m() {
        await this.N4m.CreateByActorAsync(this.GetItem(32).GetOwner())
    }
    async f5m() {
        await this.F4m.CreateByActorAsync(this.GetItem(30).GetOwner()), this.F4m.SetOnClickFunction(this.e5m)
    }
    OnStart() {
        this.Refresh(this.OpenParam)
    }
    Refresh(t) {
        this.Fq(t), this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Road && 0 === this.U4m || (this.cQa(), this.mGe(), this.J4m(), this.y5m(), this.pB1(), this._jm(), this.Pke(), this.S5m(), this.M5m())
    }
    Fq(t) {
        this.U4m = t?.RoadId ?? 0, this.x4m = t?.DeliveryType ?? Protocol_1.Aki.Protocol.VNm.Proto_Road, this.D4m = t?.OpenSource ?? 1, this.V4m = !0
    }
    cQa() {
        0 === this.D4m ? (this.Qyi.SetHelpCallBack(() => {
            var t = ConfigManager_1.ConfigManager.InfrastructureConfig.GetHelpIdActivity();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(t)
        }), this.Qyi.SetCloseCallBack(this.zYm)) : this.Qyi.SetUiActive(!1), this.GetButton(36).RootUIComp.SetUIActive(!1)
    }
    mGe() {
        this.GetText(0).ShowTextNew(this.eBn()), this.GetSprite(40).SetUIActive(!1), this.GetText(41).SetUIActive(!1);
        var t, i = ModelManager_1.ModelManager.InfrastructureModel;
        this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Road ? (this.GetText(1).SetText(this.s5m() + "m"), this.U4m === i.TracedRoadId ? (this.GetSprite(40).SetUIActive(!0), t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_InfrastructureMapMark1"), this.SetSpriteByPath(t, this.GetSprite(40), !1)) : this.U4m === i.RecommendRoadId && (this.GetSprite(40).SetUIActive(!0), t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_InfrastructureMapMark2"), this.SetSpriteByPath(t, this.GetSprite(40), !1))) : (this.GetText(41).SetUIActive(!1), this.GetText(41).ShowTextNew(this.i5m().Description), this.GetText(1).SetUIActive(!1)), 1 === this.D4m && this.a5m() ? this.SetTextureByPath(this.a5m(), this.GetTexture(29)) : this.GetTexture(29).SetUIActive(!1)
    }
    J4m() {
        this.GetText(3).ShowTextNew(this.n5m()), this.GetText(6).ShowTextNew(this.n5m()), this.GetText(8).ShowTextNew(this.n5m()), this.GetText(8).GetRealSize(), this.GetText(8).GetRenderLineNum() > InfrastructureDefine_1.MAX_INFR_MARK_INFO_LINE_NUM ? (this.GetItem(2).SetUIActive(this.V4m), this.GetItem(5).SetUIActive(!1), this.GetItem(7).SetUIActive(!this.V4m)) : (this.GetItem(2).SetUIActive(!1), this.GetItem(5).SetUIActive(!0), this.GetItem(7).SetUIActive(!1))
    }
    y5m() {
        this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Road ? this.dqf() : this.mqf()
    }
    dqf() {
        this.GetItem(9).SetUIActive(!0);
        var t = this.t5m(),
            i = this.h5m(),
            e = i?.Status ?? Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusLock,
            r = (this.GetItem(11).SetUIActive(e !== Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusComplete), this.GetText(15).SetUIActive(e === Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusComplete), ConfigManager_1.ConfigManager.UiResourceConfig.GetResourceConfig(InfrastructureDefine_1.difficultySpriteResourceId[t.Difficulty]).Path),
            r = (this.SetSpriteByPath(r, this.GetSprite(12), !0), this.GetSprite(12).SetUIActive(1 <= t.Difficulty), this.GetSprite(13).SetUIActive(!1), this.GetSprite(14).SetUIActive(!1), new Date((i?.CompleteTime ?? 0) * TimeUtil_1.TimeUtil.InverseMillisecond));
        this.GetText(15).SetText(TimeUtil_1.TimeUtil.DateFormat3(r)), e === Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusComplete ? this.GetText(10).ShowTextNew("Build_CompleteTime") : this.GetText(10).ShowTextNew("Build_BuildingDiff")
    }
    mqf() {
        var t;
        ModelManager_1.ModelManager.InfrastructureModel.FireLevel < ConfigManager_1.ConfigManager.InfrastructureConfig.GetMaxLevel() ? this.GetItem(9).SetUIActive(!1) : (this.GetText(10).ShowTextNew("Build_CompleteTime"), t = new Date(ModelManager_1.ModelManager.InfrastructureModel.FireLevelReachTime * TimeUtil_1.TimeUtil.InverseMillisecond), this.GetItem(11).SetUIActive(!1), this.GetText(15).SetUIActive(!0), this.GetText(15).SetText(TimeUtil_1.TimeUtil.DateFormat3(t)))
    }
    Pke() {
        var t = this.r5m().sort((t, i) => t[0] - i[0]).map(([t, i]) => [{
            ItemId: t,
            IncId: 0
        }, i]);
        this.pji.RefreshByData(t), 0 === t.length ? this.GetItem(16).SetUIActive(!1) : this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Road ? (t = this.h5m()?.Status ?? Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusLock, this.GetItem(16).SetUIActive(t === Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusProgress)) : this.GetItem(16).SetUIActive(ModelManager_1.ModelManager.InfrastructureModel.FireLevel < ConfigManager_1.ConfigManager.InfrastructureConfig.GetMaxLevel())
    }
    pB1() {
        var t;
        this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Observatory || this.h5m().Status !== Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusProgress ? this.GetItem(18).SetUIActive(!1) : (t = this.o5m(), this.GetItem(18).SetUIActive(0 < t.length), this.B4m.RefreshByData(this.o5m()))
    }
    _jm() {
        this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Road || ModelManager_1.ModelManager.InfrastructureModel.FireLevel >= ConfigManager_1.ConfigManager.InfrastructureConfig.GetMaxLevel() ? this.GetItem(21).SetUIActive(!1) : (this.GetItem(21).SetUIActive(!0), this.GetText(22).ShowTextNew("Observatory_FunctionOpenDesc"))
    }
    S5m() {
        var t;
        this.mGe(), this.GetButton(33).RootUIComp.SetUIActive(!1), this.GetButton(34).RootUIComp.SetUIActive(!1), this.GetButton(26).RootUIComp.SetUIActive(!1), this.GetButton(24).RootUIComp.SetUIActive(!1), this.GetItem(31).SetUIActive(!1), this.GetItem(30).SetUIActive(!1), this.GetItem(32).SetUIActive(!1), this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Road ? (t = this.h5m()?.Status ?? Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusLock, this.E5m(t)) : this.I5m(ModelManager_1.ModelManager.InfrastructureModel.FireStatus)
    }
    E5m(t) {
        var i;
        t === Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusLock ? (this.GetItem(31).SetUIActive(!0), i = ConditionGroupById_1.configConditionGroupById.GetConfig(this.t5m().ConditionId), this.BZa.Refresh({
            LockDescriptionTextId: i.HintText
        }), this.GetButton(33).RootUIComp.SetUIActive(!0)) : t === Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusProgress ? ((0 === this.D4m ? (this.GetButton(24).RootUIComp.SetUIActive(!this.t5m().DisableMark), this.GetButton(26)) : this.GetButton(34)).RootUIComp.SetUIActive(!0), this.k4m.SetLocalTextNew(ModelManager_1.ModelManager.InfrastructureModel.TracedRoadId === this.U4m ? "BuildRoadNet_RoadButton_2" : "BuildRoadNet_RoadButton_1"), this.l5m ? this.G4m.SetEnableClick(!0) : (this.GetItem(31).SetUIActive(!0), this.BZa.Refresh({
            LockDescriptionTextId: "BuildRoad_MaterialShortageTips"
        }), this.G4m.SetEnableClick(!1))) : this.GetButton(26).RootUIComp.SetUIActive(!0)
    }
    I5m(t) {
        var i = ConfigManager_1.ConfigManager.InfrastructureConfig,
            e = i.GetMaxLevel();
        ModelManager_1.ModelManager.InfrastructureModel.FireLevel >= e ? this.GetButton(26).RootUIComp.SetUIActive(!0) : t === Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusLock ? (this.GetItem(31).SetUIActive(!0), e = ConditionGroupById_1.configConditionGroupById.GetConfig(this.i5m().ConditionId), this.BZa.Refresh({
            LockDescriptionTextId: e.HintText
        }), this.GetButton(33).RootUIComp.SetUIActive(!0)) : t === Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusProgress ? (this.GetButton(26).RootUIComp.SetUIActive(!0), t = (e = ModelManager_1.ModelManager.InfrastructureModel).FireExp >= i.GetLevelConfigById(e.FireLevel + 1).Exp, 1 === this.D4m && this.GetButton(34).RootUIComp.SetUIActive(!0), this.l5m && t ? this.G4m.SetEnableClick(!0) : (this.GetItem(31).SetUIActive(!0), this.G4m.SetEnableClick(!1), this.BZa.Refresh({
            LockDescriptionTextId: "BuildRoad_ObserMaterialShortageTips"
        }))) : this.GetButton(26).RootUIComp.SetUIActive(!0)
    }
    M5m() {
        this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Road ? this.GetItem(23).SetUIActive(!1) : (this.GetItem(23).SetUIActive(ModelManager_1.ModelManager.InfrastructureModel.FireLevel >= ConfigManager_1.ConfigManager.InfrastructureConfig.GetMaxLevel()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(37), "BuildRoad_CompleteDes_1", MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.eBn()) ?? ""))
    }
    SetClickBtnBuildCb(t) {
        this.j4m = t
    }
    SetClickCaptionCloseBtnCb(t) {
        this.YYm = t
    }
    async ljm() {
        ModelManager_1.ModelManager.InfrastructureModel.TracedRoadId === this.U4m ? (await InfrastructureController_1.InfrastructureController.RequestInfrManualCancelTraceRoadRequest(), this.S5m()) : (await InfrastructureController_1.InfrastructureController.RequestInfrastructureManualSwitchTraceRoad(this.U4m), ModelManager_1.ModelManager.InfrastructureModel.TracedRoadId === this.U4m && (0 === this.D4m ? (UiManager_1.UiManager.CloseView("InfrRoadNetworkInfoView"), UiManager_1.UiManager.CloseView("InfrRoadNetworkMainView"), ModelManager_1.ModelManager.InfrastructureModel.SetNeedHighlightTrackedRoad(!0)) : InfrastructureController_1.InfrastructureController.OpenInfrastructureMainView({
            NeedFocusBuildQuest: !0,
            NeedPlayBuildSuccessSeq: !1
        })))
    }
    async Pkf() {
        var t, i;
        this.x4m !== Protocol_1.Aki.Protocol.VNm.Proto_Road || this.h5m().Status !== Protocol_1.Aki.Protocol.zNm.Proto_InfrStatusProgress || ModelManager_1.ModelManager.InfrastructureModel.TracedRoadId === this.U4m || this.t5m().DisableMark || await InfrastructureController_1.InfrastructureController.RequestInfrastructureManualSwitchTraceRoad(this.U4m), this.x4m === Protocol_1.Aki.Protocol.VNm.Proto_Road ? (t = this.t5m(), 3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t.BuildConditionQuestId) ? (i = {
            MarkType: 43,
            MarkId: this.t5m().MarkId
        }, WorldMapController_1.WorldMapController.OpenView(2, !1, i)) : SkipTaskManager_1.SkipTaskManager.RunByConfigId(t.JumpId)) : 0 !== this.i5m().JumpId && SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.i5m().JumpId)
    }
}
exports.InfrMaterialsDeliveryInfoPanel = InfrMaterialsDeliveryInfoPanel;
//# sourceMappingURL=InfrMaterialsDeliveryInfoPanel.js.map