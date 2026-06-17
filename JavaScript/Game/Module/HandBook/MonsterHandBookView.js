"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MonsterHandBookView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    UiLayerType_1 = require("../../Ui/Define/UiLayerType"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    FilterSortEntrance_1 = require("../Common/FilterSort/FilterSortEntrance"),
    MeshStreamDefine_1 = require("../MeshStream/MeshStreamDefine"),
    MeshStreamTaskContext_1 = require("../MeshStream/MeshStreamTaskContext"),
    VisionCameraInputItem_1 = require("../Phantom/Vision/View/VisionCameraInputItem"),
    RoleModelLoadingItem_1 = require("../RoleUi/Component/RoleModelLoadingItem"),
    UiCameraControlRotationComponent_1 = require("../UiCamera/UiCameraComponent/UiCameraControlRotationComponent"),
    UiCameraManager_1 = require("../UiCamera/UiCameraManager"),
    UiCameraAnimationManager_1 = require("../UiCameraAnimation/UiCameraAnimationManager"),
    UiSceneManager_1 = require("../UiComponent/UiSceneManager"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    DynScrollView_1 = require("../Util/ScrollView/DynScrollView"),
    HandBookDefine_1 = require("./HandBookDefine"),
    MonsterHandBookDynamicItem_1 = require("./MonsterHandBookDynamicItem"),
    MonsterHandBookItem_1 = require("./MonsterHandBookItem");
class MonsterHandBookView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.mhd = void 0, this.zji = void 0, this.V6e = void 0, this
            .fhd = void 0, this.Upt = ResourceSystem_1.ResourceSystem.InvalidId, this.Tpt = void 0, this.qpd =
            MeshStreamDefine_1.INVALID_MESH_STREAM_TASK_ID, this.Ipt = void 0, this.Apt = !1, this.ghd = 0, this
            .Rjt = !0, this.upt = void 0, this.cpt = 0, this.Chd = !1, this.NPn = (e, i, t) => {
                var s = new MonsterHandBookItem_1.MonsterHandBookItem;
                return s.OnClickCallBack = this.phd, s
            }, this.phd = (e, i, t) => {
                this.zji !== e && this.zji?.SetToggleStateForce(0), this.zji = e, i !== this.ghd && (this
                    .Chd = !1, this.ghd = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("HandBook", 5,
                        "monsterInfoId:" + this.ghd), ModelManager_1.ModelManager.HandBookModel
                    .CurrentSelectMonsterHandBookId = this.ghd, this.kpt(), this.Rjt = t, this.Rjt || this
                    .Fpt(), this.vhd(), this.yhd(i))
            }, this.Z6e = e => {
                if (!e || e.length <= 0) this.GetUIDynScrollViewComponent(4)
                    .RootUIComp.SetUIActive(!1);
                else {
                    this.GetUIDynScrollViewComponent(4)
                        .RootUIComp.SetUIActive(!0);
                    var i = new Map;
                    for (const n of e) {
                        var t = ConfigManager_1.ConfigManager.HandBookConfig.GetMonsterHandBookConfigById(n);
                        if (t) {
                            let e = i.get(t.Type);
                            (e = e || [])
                            .push(t.Id), i.set(t.Type, e)
                        }
                    }
                    var s, o, r = [];
                    for ([s, o] of i) {
                        var a = new HandBookDefine_1.MonsterHandBookDynamicData,
                            a = (a.TitleId = ConfigManager_1.ConfigManager.HandBookConfig
                                .GetMonsterHandBookTypeConfigById(s)
                                ?.Descrtption ?? "", r.push(a), new HandBookDefine_1.MonsterHandBookDynamicData
                                );
                        a.MonsterList = o, r.push(a)
                    }
                    r.length <= 0 ? this.vhd() : (ModelManager_1.ModelManager.HandBookModel
                        .CurrentSelectMonsterHandBookId = e[0], this.mhd?.RefreshByData(r))
                }
            }, this.Npt = () => {
                if (!this.Apt) {
                    this.UiViewSequence?.PlaySequence("On"), this.GetButton(21)
                        .RootUIComp.SetUIActive(!0), this.GetButton(12)
                        .RootUIComp.SetUIActive(!1), this.GetButton(13)
                        .RootUIComp.SetUIActive(!1), this.lqe?.SetCloseBtnActive(!1), this.Apt = !0;
                    const i = UiCameraManager_1.UiCameraManager.Get()
                        .GetUiCameraComponent(UiCameraControlRotationComponent_1
                            .UiCameraControlRotationComponent);
                    var e = ConfigManager_1.ConfigManager.HandBookConfig.GetMonsterHandBookConfigById(this.ghd);
                    if (e) {
                        const t = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterBodyTypeConfig(e
                            .MonsterBodyType);
                        ResourceSystem_1.ResourceSystem.LoadAsync(t.MoveForwardCurvePath, UE.CurveFloat, e => {
                            e && i.DoMoveForward(t.MoveForwardDistance, t.MoveForwardDuration, e)
                        }, 100, this.MemoryTag), this.Ipt.CanPitchInput = !0, this.SAt()
                    }
                }
            }, this.wpt = () => {
                if (this.Apt) {
                    this.UiViewSequence?.PlaySequence("Off"), this.GetButton(21)
                        .RootUIComp.SetUIActive(!1), this.GetButton(12)
                        .RootUIComp.SetUIActive(!0), this.lqe?.SetCloseBtnActive(!0), this.GetButton(13)
                        .RootUIComp.SetUIActive(!this.Rjt && 1 < (this.upt?.length ?? 0)), this.Apt = !1;
                    const t = UiCameraManager_1.UiCameraManager.Get()
                        .GetUiCameraComponent(UiCameraControlRotationComponent_1
                            .UiCameraControlRotationComponent);
                    var e = ConfigManager_1.ConfigManager.HandBookConfig.GetMonsterHandBookConfigById(this.ghd);
                    if (e) {
                        const s = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterBodyTypeConfig(e
                            .MonsterBodyType);
                        ResourceSystem_1.ResourceSystem.LoadAsync(s.MoveForwardCurvePath, UE.CurveFloat, e => {
                            var i;
                            e && (i = UiSceneManager_1.UiSceneManager.GetHandBookVision()) && i
                            .IsValid() && (t.SetArmLength(i.CameraArmLength), t
                                .SetArmRotationByDefaultCamera(), t.StartFade(s.MoveForwardDuration,
                                    e, !0, !0, !0, !0))
                        }, 100, this.MemoryTag), this.Ipt.CanPitchInput = !1, this.SAt()
                    }
                } else Log_1.Log.CheckError() && Log_1.Log.Error("HandBook", 5, "重复退出声骸图鉴的内部界面")
            }, this.Cpt = () => {
                var e;
                this.upt && (this.cpt++, this.cpt >= this.upt.length && (this.cpt = 0), this.Chd = 0 < this.cpt,
                    e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(this.upt[this
                        .cpt])
                    .MonsterId, e = ConfigManager_1.ConfigManager.HandBookConfig
                    .GetMonsterHandBookConfigByMonsterId(e), this.ghd = e?.Id ?? 0, 0 === this.cpt ? (e =
                        ModelManager_1.ModelManager.HandBookModel.GetHandBookInfo(0, e.Id), this.Rjt =
                        void 0 === e) : this.Rjt = 0 < this.cpt && !ModelManager_1.ModelManager
                    .PhantomBattleModel.GetSkinIsUnlock(this.upt[this.cpt]), this.kpt(), this.Tpt
                    .SetLoadingActive(!1), this.Rjt || this.Fpt(), this.vhd())
            }, this.yYd = () => {
                this.wpt()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIDynScrollViewComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIHorizontalLayout],
            [10, UE.UIItem],
            [11, UE.UIText],
            [12, UE.UIButtonComponent],
            [13, UE.UIButtonComponent],
            [14, UE.UIHorizontalLayout],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIText],
            [20, UE.UIText],
            [21, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [12, this.Npt],
            [13, this.Cpt],
            [21, this.yYd]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner()), this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.lqe.SetTitleByTextIdAndArgNew("HandBookEntrance_0_Name"), this.lqe.SetHelpBtnActive(!1),
            this.fhd = new MonsterHandBookDynamicItem_1.MonsterHandBookDynamicItem, this.mhd =
            new DynScrollView_1.DynamicScrollView(this.GetUIDynScrollViewComponent(4), this.GetItem(5), this
                .fhd, this.NPn), await this.mhd.Init(), this.Ipt = new VisionCameraInputItem_1
            .VisionCameraInputItem, await this.Ipt.OnlyCreateByActorAsync(this.GetItem(1)
                .GetOwner()), this.AddChild(this.Ipt), this.Tpt = new RoleModelLoadingItem_1
            .RoleModelLoadingItem, await this.Tpt.CreateThenShowByResourceIdAsync("UiItem_Loading_Prefab",
                UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Pop))
            .finally(() => {
                this.Tpt.SetLoadingActive(!1)
            }), this.V6e = new FilterSortEntrance_1.FilterSortEntrance(this.GetItem(6), this.Z6e), this
            .GetButton(21)
            .RootUIComp.SetUIActive(!1)
    }
    OnBeforeShow() {
        this.Shd(), this.V6e.UpdateData(44, ModelManager_1.ModelManager.HandBookModel
            .GetAllHandBookMonsterIdList())
    }
    vhd() {
        var e, i;
        this.wke() || (e = ConfigManager_1.ConfigManager.HandBookConfig.GetMonsterHandBookConfigById(this
            .ghd)) && (i = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterInfoConfig(this.ghd),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), i.Name), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(8), ConfigManager_1.ConfigManager.HandBookConfig
                    .GetMonsterHandBookTypeConfigById(e.Type)
                    ?.Descrtption ?? ""), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), i
                .DiscoveredDes), this.lpl(e.MonsterId))
    }
    wke() {
        return this.GetButton(12)
            .RootUIComp.SetUIActive(!this.Rjt), this.Rjt || !this.ghd ? (this.GetItem(17)
                .SetUIActive(!0), this.GetItem(16)
                .SetUIActive(!1), this.Ipt?.SetUiActive(!1), this.Chd ? (this.GetText(20)
                    .SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(19),
                        "MonsterHandBookMonsterSkinNotHave")) : (this.GetText(20)
                    .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(19),
                        "MonsterHandBookMonsterNotHave"), this.GetButton(13)
                    .RootUIComp.SetUIActive(!1)), this.Tpt.SetLoadingActive(!1), !0) : (this.GetItem(17)
                .SetUIActive(!1), this.GetItem(16)
                .SetUIActive(!0), this.Ipt?.SetUiActive(!0), !1)
    }
    Shd() {
        var e = ControllerHolder_1.ControllerHolder.HandBookController.GetCollectProgress(0);
        LguiUtil_1.LguiUtil.SetLocalText(this.GetText(3), "RoleExp", e[0], e[1])
    }
    Fpt() {
        if (this.Upt !== ResourceSystem_1.ResourceSystem.InvalidId || void 0 !== UiSceneManager_1.UiSceneManager
            .GetHandBookVision()) Log_1.Log.CheckError() && Log_1.Log.Error("HandBook", 5, "怪物模型重复加载");
        else {
            this.Tpt.SetLoadingActive(!0);
            const i = this.ghd;
            var e = ConfigManager_1.ConfigManager.HandBookConfig.GetMonsterHandBookConfigById(i);
            e ? this.Upt = ResourceSystem_1.ResourceSystem.LoadAsync(e.HandBookBp + "_C", UE.Class, e => {
                this.jpt(i, e)
            }, 100, this.MemoryTag) : Log_1.Log.CheckError() && Log_1.Log.Error("HandBook", 5, "怪物图鉴配置不存在",
                ["monsterId", i])
        }
    }
    jpt(e, i) {
        UiSceneManager_1.UiSceneManager.CreateHandBookVision(i);
        var i = UiSceneManager_1.UiSceneManager.GetHandBookVision(),
            t = (i.SetActorHiddenInGame(!0), UE.NewArray(UE.SkeletalMesh)),
            s = UE.NewArray(UE.StaticMesh),
            o = i.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass()),
            r = i.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
        if (o)
            for (let e = 0; e < o.Num(); e++) {
                var a = o.Get(e);
                a.SetForcedLOD(1), t.Add(a.SkeletalMesh)
            }
        if (r)
            for (let e = 0; e < r.Num(); e++) {
                var n = r.Get(e);
                n.SetForcedLodModel(1), s.Add(n.StaticMesh)
            }
        i = new MeshStreamTaskContext_1.MeshStreamTaskContext;
        i.SkeletalMeshes = t, i.StaticMeshes = s, i.OnTaskFinish = () => {
            this.Kpt(e)
        }, this.qpd = ControllerHolder_1.ControllerHolder.MeshStreamController.AddMeshStreamTask(i)
    }
    Kpt(e) {
        var i = UiCameraManager_1.UiCameraManager.Get()
            .GetUiCameraComponent(UiCameraControlRotationComponent_1.UiCameraControlRotationComponent),
            t = UiSceneManager_1.UiSceneManager.GetHandBookVision();
        t ? t.CameraArmLength <= 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("HandBook", 5, "相机臂长配置为空") : (e =
            ConfigManager_1.ConfigManager.HandBookConfig.GetMonsterHandBookConfigById(e)) && (
            UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(e
                .HandBookCamera, !1, !1), i.SetArmLength(t.CameraArmLength), t?.SetActorHiddenInGame(!1), t
            ?.PlayStart(), this.Tpt?.SetLoadingActive(!1)) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "HandBook", 5, "声骸模型为空")
    }
    kpt() {
        this.Upt !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem
                .CancelAsyncLoad(this.Upt), this.Upt = ResourceSystem_1.ResourceSystem.InvalidId), this.qpd !==
            MeshStreamDefine_1.INVALID_MESH_STREAM_TASK_ID && (ControllerHolder_1.ControllerHolder
                .MeshStreamController.RemoveMeshStreamTask(this.qpd), this.qpd = MeshStreamDefine_1
                .INVALID_MESH_STREAM_TASK_ID), UiSceneManager_1.UiSceneManager.GetHandBookVision() &&
            UiSceneManager_1.UiSceneManager.DestroyHandBookVision()
    }
    OnBeforeDestroy() {
        this.kpt(), this.Tpt.Destroy()
    }
    SAt() {
        this.GetItem(18)
            .SetUIActive(!this.Apt), this.GetItem(16)
            .SetUIActive(!this.Apt), this.lqe?.SetUiActive(!this.Apt)
    }
    lpl(e) {
        this.Chd || (this.upt = void 0, !e || !(e = ModelManager_1.ModelManager.PhantomBattleModel
                .GetMonsterSkinListByMonsterId(e)) || e.length <= 0 ? this.GetButton(13)
            .RootUIComp.SetUIActive(!1) : (this.GetButton(13)
                .RootUIComp.SetUIActive(!this.Rjt && 1 < e.length), this.upt = e, this.cpt = 0))
    }
    yhd(e) {
        var i = ModelManager_1.ModelManager.HandBookModel.GetHandBookInfo(0, e);
        i && !i.IsRead && ControllerHolder_1.ControllerHolder.HandBookController.SendIllustratedReadRequest(0,
            e)
    }
}
exports.MonsterHandBookView = MonsterHandBookView;
//# sourceMappingURL=MonsterHandBookView.js.map
