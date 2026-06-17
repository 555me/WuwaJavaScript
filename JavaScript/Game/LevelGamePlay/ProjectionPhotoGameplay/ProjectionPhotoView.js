"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ProjectionPhotoView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    GlobalConfigFromCsvByName_1 = require("../../../Core/Define/ConfigQuery/GlobalConfigFromCsvByName"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../Module/Common/LevelSequencePlayer"),
    UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    LevelGeneralNetworks_1 = require("../LevelGeneralNetworks"),
    ProjectionPhotoDragItem_1 = require("./ProjectionPhotoDragItem"),
    ProjectionPhotoItem_1 = require("./ProjectionPhotoItem"),
    ProjectionPhotoShowItem_1 = require("./ProjectionPhotoShowItem"),
    ProjectionPhotoSlider_1 = require("./ProjectionPhotoSlider"),
    DRAG_FINISH_EVENT = "ProjectionMachine_Choice",
    SHOW_TIPS_ENTITY_ID = 687700167;
class ProjectionPhotoView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.lqe = void 0, this.MNp = void 0, this.ENp = void 0,
            this.INp = void 0, this.TNp = void 0, this.m6p = void 0, this.g6p = void 0, this.Ho0 = void 0, this
            .DNp = .1, this.HDe = () => {}, this.Zi0 = !1, this.er0 = 1.5, this.tr0 = -1, this.$pt = void 0,
            this.yct = e => {
                "Close2" !== e && "Activate" !== e || this.CloseMe()
            }, this.UQc = () => {
                this.HNp()
            }, this.jo0 = () => {
                this.Ho0?.SetUIActive(!1)
            }, this.dZ0 = () => {
                this.lqe?.SetCloseBtnActive(!1)
            }, this.mZ0 = () => {
                this.lqe?.SetCloseBtnActive(!0)
            }, this.jNp = () => {
                this.OpenParam && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this
                        .OpenParam.EntityId, DRAG_FINISH_EVENT), this.MNp.SetHidden(!0), this.Zi0 || this
                    .OpenParam?.PbDataId !== SHOW_TIPS_ENTITY_ID || this.Ho0?.SetUIActive(!0), this.Zi0 ? this
                    .tr0 = this.er0 : this.$pt?.PlayLevelSequenceByName("Change")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UISliderComponent],
            [3, UE.UISliderComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e;
        void 0 === this.OpenParam ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 31,
            "ProjectionPhotoView OpenParam is undefined") : (this.HDe = this.OpenParam.FinishCallback,
            e = [], this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.lqe.SetCloseCallBack(() => {
                this.HDe(!1), this.CloseMe()
            }), e.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), this.INp = new ProjectionPhotoDragItem_1.ProjectionPhotoDragItem(void 0), e
            .push(this.INp.CreateThenShowByActorAsync(this.GetButton(7)
                .GetOwner())), this.INp.SetHidden(!0), this.MNp = new ProjectionPhotoItem_1
            .ProjectionPhotoItem(this.OpenParam.Config.PhotoAsset), e.push(this.MNp
                .CreateThenShowByActorAsync(this.GetButton(5)
                    .GetOwner())), this.MNp.SetHidden(ModelManager_1.ModelManager.InventoryModel
                .GetItemCountByConfigId(this.OpenParam.Config.ItemId) <= 0), this.MNp.SetDragItem(this.INp),
            this.ENp = new ProjectionPhotoItem_1.ProjectionPhotoItem(void 0), e.push(this.ENp
                .CreateThenShowByActorAsync(this.GetButton(4)
                    .GetOwner())), this.ENp.SetHidden(this.OpenParam.Config.HideFixedPhoto ?? !1), this.ENp
            .SetDisable(!0), this.TNp = new ProjectionPhotoShowItem_1.ProjectionPhotoShowItem, e.push(this
                .TNp.CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner())), this.m6p = new ProjectionPhotoSlider_1.ProjectionPhotoSlider, e.push(this
                .m6p.CreateThenShowByActorAsync(this.GetSlider(2)
                    .GetOwner())), this.m6p.SetConfig(this.OpenParam.Config.PhotoFilter?.DefaultParam1 ?? -
                1, this.OpenParam.Config.PhotoFilter?.TargetParam1 ?? -1, this.DNp, !0), this.g6p =
            new ProjectionPhotoSlider_1.ProjectionPhotoSlider, e.push(this.g6p.CreateThenShowByActorAsync(
                this.GetSlider(3)
                .GetOwner())), this.g6p.SetConfig(this.OpenParam.Config.PhotoFilter?.DefaultParam2 ?? -1,
                this.OpenParam.Config.PhotoFilter?.TargetParam2 ?? -1, this.DNp, !1), this.Zi0 = void 0 ===
            this.OpenParam.Config.PhotoFilter, await Promise.all(e), (e = GlobalConfigFromCsvByName_1
                .configGlobalConfigFromCsvByName.GetConfig("ProjectionPhotoGameplay.SliderTolerance")) && (
                this.DNp = parseFloat(e.Value)), (e = GlobalConfigFromCsvByName_1
                .configGlobalConfigFromCsvByName.GetConfig("ProjectionPhotoGameplay.AutoFinishTime")) && (
                this.er0 = parseFloat(e.Value)), this.Ho0 = this.GetItem(9), this.Ho0?.SetUIActive(!1), this
            .$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.$pt
            .BindSequenceCloseEvent(this.yct), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnProjectionPhotoItemPointDown, this.dZ0), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnProjectionPhotoItemPointUp, this.mZ0), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnProjectionPhotoItemStartDrag, this.dZ0), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoItemEndDrag, this.mZ0), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag, this.jNp), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoSliderEndDrag, this.UQc),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHorizontalSliderValueFirstChange, this
                .jo0))
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemPointDown, this.dZ0),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemPointUp, this.mZ0),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemStartDrag, this.dZ0),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemEndDrag, this.mZ0),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag, this.jNp),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoSliderEndDrag, this.UQc),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHorizontalSliderValueFirstChange, this
                .jo0)
    }
    HNp() {
        this.m6p.IsFinish() && this.g6p.IsFinish() && (this.HDe(!0), this.f6p(), this.Zi0 ? this.$pt
            ?.PlayLevelSequenceByName("Activate") : TimerSystem_1.TimerSystem.Delay(() => {
                this.$pt?.PlayLevelSequenceByName("Close2")
            }, 700))
    }
    OnTick(e) {
        0 < this.tr0 && (this.tr0 -= e / 1e3, this.tr0 <= 0) && (this.tr0 = -1, this.HNp())
    }
    f6p() {
        var e = Protocol_1.Aki.Protocol.xkp.create(),
            t = Protocol_1.Aki.Protocol.Gkp.create(),
            i = ModelManager_1.ModelManager.CreatureModel?.GetEntity(this.OpenParam.EntityId)
            ?.Entity;
        i && (i = i.GetComponent(0), t.Hfp = i.GetPbDataId(), t.L8n = this.OpenParam.Config.ItemId, e.kkp = t,
            Net_1.Net.Call(24039, e, e => {
                e?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckError() && Log_1.Log.Error(
                    "LevelPlay", 31, "ProjectionPhotoView RequestHandInItem failed", ["ErrorCode", e
                        ?.Q4n
                    ])
            }))
    }
}
exports.ProjectionPhotoView = ProjectionPhotoView;
//# sourceMappingURL=ProjectionPhotoView.js.map
