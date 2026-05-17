"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ProjectionPhotoView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    GlobalConfigFromCsvByName_1 = require("../../../Core/Define/ConfigQuery/GlobalConfigFromCsvByName"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    LevelGeneralNetworks_1 = require("../LevelGeneralNetworks"),
    ProjectionPhotoDragItem_1 = require("./ProjectionPhotoDragItem"),
    ProjectionPhotoItem_1 = require("./ProjectionPhotoItem"),
    ProjectionPhotoShowItem_1 = require("./ProjectionPhotoShowItem"),
    ProjectionPhotoSlider_1 = require("./ProjectionPhotoSlider"),
    DRAG_FINISH_EVENT = "ProjectionMachine_Choice";
class ProjectionPhotoView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.lqe = void 0, this.JMp = void 0, this.ZMp = void 0, this.eEp = void 0, this.tEp = void 0, this.SFp = void 0, this.MFp = void 0, this.UQp = void 0, this.GDp = .1, this.HDe = () => {}, this.sKp = !1, this.aKp = 1.5, this.hKp = -1, this.UQc = () => {
            this.gEp()
        }, this.DQp = () => {
            this.UQp?.SetUIActive(!1)
        }, this.fEp = () => {
            this.OpenParam && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.OpenParam.EntityId, DRAG_FINISH_EVENT), this.JMp.SetHidden(!0), this.UQp?.SetUIActive(!0), this.sKp && (this.hKp = this.aKp)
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
        var t;
        void 0 === this.OpenParam ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 31, "ProjectionPhotoView OpenParam is undefined") : (this.HDe = this.OpenParam.FinishCallback, t = [], this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.lqe.SetCloseCallBack(() => {
            this.HDe(!1), this.CloseMe()
        }), t.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), this.eEp = new ProjectionPhotoDragItem_1.ProjectionPhotoDragItem(void 0), t.push(this.eEp.CreateThenShowByActorAsync(this.GetButton(7).GetOwner())), this.eEp.SetHidden(!0), this.JMp = new ProjectionPhotoItem_1.ProjectionPhotoItem(this.OpenParam.PhotoPath), t.push(this.JMp.CreateThenShowByActorAsync(this.GetButton(5).GetOwner())), this.JMp.SetHidden(ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.OpenParam.ItemId) <= 0), this.JMp.SetDragItem(this.eEp), this.ZMp = new ProjectionPhotoItem_1.ProjectionPhotoItem(void 0), t.push(this.ZMp.CreateThenShowByActorAsync(this.GetButton(4).GetOwner())), this.ZMp.SetHidden(!1), this.ZMp.SetDisable(!0), this.tEp = new ProjectionPhotoShowItem_1.ProjectionPhotoShowItem, t.push(this.tEp.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())), this.SFp = new ProjectionPhotoSlider_1.ProjectionPhotoSlider, t.push(this.SFp.CreateThenShowByActorAsync(this.GetSlider(2).GetOwner())), this.SFp.SetConfig(this.OpenParam.HorizontalOriginValue, this.OpenParam.HorizontalTargetValue, this.GDp, !0), this.MFp = new ProjectionPhotoSlider_1.ProjectionPhotoSlider, t.push(this.MFp.CreateThenShowByActorAsync(this.GetSlider(3).GetOwner())), this.MFp.SetConfig(this.OpenParam.VerticalOriginValue, this.OpenParam.VerticalTargetValue, this.GDp, !1), this.sKp = -1 === this.OpenParam.HorizontalOriginValue && -1 === this.OpenParam.HorizontalTargetValue && -1 === this.OpenParam.VerticalOriginValue && -1 === this.OpenParam.VerticalTargetValue, await Promise.all(t), (t = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("ProjectionPhotoGameplay.SliderTolerance")) && (this.GDp = parseFloat(t.Value)), (t = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("ProjectionPhotoGameplay.AutoFinishTime")) && (this.aKp = parseFloat(t.Value)), this.UQp = this.GetItem(9), this.UQp?.SetUIActive(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag, this.fEp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoSliderEndDrag, this.UQc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHorizontalSliderValueFirstChange, this.DQp))
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag, this.fEp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoSliderEndDrag, this.UQc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHorizontalSliderValueFirstChange, this.DQp)
    }
    gEp() {
        this.SFp.IsFinish() && this.MFp.IsFinish() && (this.HDe(!0), this.EFp(), this.CloseMe())
    }
    OnTick(t) {
        this.SFp?.Tick(t), this.MFp?.Tick(t), 0 < this.hKp && (this.hKp -= t / 1e3, this.hKp <= 0) && (this.hKp = -1, this.gEp())
    }
    EFp() {
        var t = Protocol_1.Aki.Protocol.cUp.create(),
            e = Protocol_1.Aki.Protocol.CUp.create(),
            i = ModelManager_1.ModelManager.CreatureModel?.GetEntity(this.OpenParam.EntityId)?.Entity;
        i && (i = i.GetComponent(0), e.gUp = i.GetPbDataId(), e.L8n = this.OpenParam.ItemId, t.mUp = e, Net_1.Net.Call(24039, t, t => {
            t?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 31, "ProjectionPhotoView RequestHandInItem failed", ["ErrorCode", t?.Q4n])
        }))
    }
}
exports.ProjectionPhotoView = ProjectionPhotoView;
//# sourceMappingURL=ProjectionPhotoView.js.map