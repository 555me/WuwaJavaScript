"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ProjectionPhotoView = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
GlobalConfigFromCsvByName_1 = require("../../../Core/Define/ConfigQuery/GlobalConfigFromCsvByName");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../Module/Common/LevelSequencePlayer");
UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem");
LevelGeneralNetworks_1 = require("../LevelGeneralNetworks");
ProjectionPhotoDragItem_1 = require("./ProjectionPhotoDragItem");
ProjectionPhotoItem_1 = require("./ProjectionPhotoItem");
ProjectionPhotoShowItem_1 = require("./ProjectionPhotoShowItem");
ProjectionPhotoSlider_1 = require("./ProjectionPhotoSlider");
DRAG_FINISH_EVENT = "ProjectionMachine_Choice";
SHOW_TIPS_ENTITY_ID = 687700167;
class ProjectionPhotoView extends UiTickViewBase_1.UiTickViewBase
{

    constructor()
    {

        super(...arguments);
        this.OpenParam = void 0;
        this.lqe = void 0;
        this.JMp = void 0;
        this.ZMp = void 0;
        this.eEp = void 0;
        this.tEp = void 0;
        this.SFp = void 0;
        this.MFp = void 0;
        this.UQp = void 0;
        this.GDp = .1;
        this.HDe = () =>
        {};
        this.sKp = !1;
        this.aKp = 1.5;
        this.hKp = -1;
        this.$pt = void 0;
        this.yct = e =>
        {

            "Close2" !== e && "Activate" !== e || this.CloseMe()
        };
        this.UQc = () =>
        {

            this.gEp()
        };
        this.DQp = () =>
        {

            this.UQp?.SetUIActive(!1)
        };
        this.C10 = () =>
        {

            this.lqe?.SetCloseBtnActive(!1)
        };
        this.p10 = () =>
        {

            this.lqe?.SetCloseBtnActive(!0)
        };
        this.fEp = () =>
        {

            this.OpenParam && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.OpenParam.EntityId, DRAG_FINISH_EVENT);
            this.JMp.SetHidden(!0);
            this.sKp || this.OpenParam?.PbDataId !== SHOW_TIPS_ENTITY_ID || this.UQp?.SetUIActive(!0);
            this.sKp ? this.hKp = this.aKp : this.$pt?.PlayLevelSequenceByName("Change")
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UISliderComponent], [3, UE.UISliderComponent], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIButtonComponent], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {

        var e;
        void 0 === this.OpenParam ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 31, "ProjectionPhotoView OpenParam is undefined") : (this.HDe = this.OpenParam.FinishCallback; e = []; this.lqe = new PopupCaptionItem_1.PopupCaptionItem; this.lqe.SetCloseCallBack(() =>
        {

            this.HDe(!1);
            this.CloseMe()
        }), e.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())); this.eEp = new ProjectionPhotoDragItem_1.ProjectionPhotoDragItem(void 0), e.push(this.eEp.CreateThenShowByActorAsync(this.GetButton(7).GetOwner())); this.eEp.SetHidden(!0); this.JMp = new ProjectionPhotoItem_1.ProjectionPhotoItem(this.OpenParam.Config.PhotoAsset), e.push(this.JMp.CreateThenShowByActorAsync(this.GetButton(5).GetOwner())); this.JMp.SetHidden(ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.OpenParam.Config.ItemId) <= 0); this.JMp.SetDragItem(this.eEp); this.ZMp = new ProjectionPhotoItem_1.ProjectionPhotoItem(void 0), e.push(this.ZMp.CreateThenShowByActorAsync(this.GetButton(4).GetOwner())); this.ZMp.SetHidden(this.OpenParam.Config.HideFixedPhoto ?? !1); this.ZMp.SetDisable(!0); this.tEp = new ProjectionPhotoShowItem_1.ProjectionPhotoShowItem, e.push(this.tEp.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())); this.SFp = new ProjectionPhotoSlider_1.ProjectionPhotoSlider, e.push(this.SFp.CreateThenShowByActorAsync(this.GetSlider(2).GetOwner())); this.SFp.SetConfig(this.OpenParam.Config.PhotoFilter?.DefaultParam1 ?? -1; this.OpenParam.Config.PhotoFilter?.TargetParam1 ?? -1; this.GDp, !0); this.MFp = new ProjectionPhotoSlider_1.ProjectionPhotoSlider, e.push(this.MFp.CreateThenShowByActorAsync(this.GetSlider(3).GetOwner())); this.MFp.SetConfig(this.OpenParam.Config.PhotoFilter?.DefaultParam2 ?? -1; this.OpenParam.Config.PhotoFilter?.TargetParam2 ?? -1; this.GDp, !1); this.sKp = void 0 === this.OpenParam.Config.PhotoFilter, await Promise.all(e), (e = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("ProjectionPhotoGameplay.SliderTolerance")) && (this.GDp = parseFloat(e.Value)), (e = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("ProjectionPhotoGameplay.AutoFinishTime")) && (this.aKp = parseFloat(e.Value)); this.UQp = this.GetItem(9); this.UQp?.SetUIActive(!1); this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem); this.$pt.BindSequenceCloseEvent(this.yct), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoItemPointDown; this.C10), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoItemPointUp; this.p10), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoItemStartDrag; this.C10), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoItemEndDrag; this.p10), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag; this.fEp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoSliderEndDrag; this.UQc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHorizontalSliderValueFirstChange; this.DQp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.p10))
    }
    OnBeforeDestroy()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemPointDown; this.C10), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemPointUp; this.p10), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemStartDrag; this.C10), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemEndDrag; this.p10), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag; this.fEp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoSliderEndDrag; this.UQc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHorizontalSliderValueFirstChange; this.DQp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.p10)
    }
    gEp()
    {

        this.SFp.IsFinish() && this.MFp.IsFinish() && (this.HDe(!0); this.EFp(); this.sKp ? this.$pt?.PlayLevelSequenceByName("Activate") : TimerSystem_1.TimerSystem.Delay(() =>
        {

            this.$pt?.PlayLevelSequenceByName("Close2")
        }, 700))
    }
    OnTick(e)
    {

        0 < this.hKp && (this.hKp -= e / 1e3; this.hKp <= 0) && (this.hKp = -1; this.gEp())
    }
    EFp()
    {

        var e = Protocol_1.Aki.Protocol.cUp.create();
        t = Protocol_1.Aki.Protocol.CUp.create();
        i = ModelManager_1.ModelManager.CreatureModel?.GetEntity(this.OpenParam.EntityId)?.Entity;
        i && (i = i.GetComponent(0); t.gUp = i.GetPbDataId(); t.L8n = this.OpenParam.Config.ItemId; e.mUp = t, Net_1.Net.Call(24039, e; e =>
        {

            e?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 31, "ProjectionPhotoView RequestHandInItem failed", ["ErrorCode", e?.Q4n])
        }))
    }
}
exports.ProjectionPhotoView = ProjectionPhotoView;
//# sourceMappingURL=ProjectionPhotoView.js.map
