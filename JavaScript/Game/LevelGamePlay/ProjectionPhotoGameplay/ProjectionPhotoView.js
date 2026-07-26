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
        this.RNp = void 0;
        this.LNp = void 0;
        this.wNp = void 0;
        this.bNp = void 0;
        this.v6p = void 0;
        this.y6p = void 0;
        this.Yo0 = void 0;
        this.qNp = .1;
        this.HDe = () =>
        {};
        this.Ii0 = !1;
        this.Ti0 = 1.5;
        this.Ri0 = -1;
        this.$pt = void 0;
        this.yct = e =>
        {
            "Close2" !== e && "Activate" !== e || this.CloseMe()
        };
        this.UQc = () =>
        {
            this.KNp()
        };
        this.zo0 = () =>
        {
            this.Yo0?.SetUIActive(!1)
        };
        this.tev = () =>
        {
            this.lqe?.SetCloseBtnActive(!1)
        };
        this.iev = () =>
        {
            this.lqe?.SetCloseBtnActive(!0)
        };
        this.QNp = () =>
        {
            this.OpenParam && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.OpenParam.EntityId, DRAG_FINISH_EVENT);
            this.RNp.SetHidden(!0);
            this.Ii0 || this.OpenParam?.PbDataId !== SHOW_TIPS_ENTITY_ID || this.Yo0?.SetUIActive(!0);
            this.Ii0 ? this.Ri0 = this.Ti0 : this.$pt?.PlayLevelSequenceByName("Change")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UISliderComponent], [3, UE.UISliderComponent], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIButtonComponent], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        var e;
        void 0 === this.OpenParam ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 32, "ProjectionPhotoView OpenParam is undefined") : (this.HDe = this.OpenParam.FinishCallback; e = []; this.lqe = new PopupCaptionItem_1.PopupCaptionItem; this.lqe.SetCloseCallBack(() =>
        {
            this.HDe(!1);
            this.CloseMe()
        }), e.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())); this.wNp = new ProjectionPhotoDragItem_1.ProjectionPhotoDragItem(void 0), e.push(this.wNp.CreateThenShowByActorAsync(this.GetButton(7).GetOwner())); this.wNp.SetHidden(!0); this.RNp = new ProjectionPhotoItem_1.ProjectionPhotoItem(this.OpenParam.Config.PhotoAsset), e.push(this.RNp.CreateThenShowByActorAsync(this.GetButton(5).GetOwner())); this.RNp.SetHidden(ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.OpenParam.Config.ItemId) <= 0); this.RNp.SetDragItem(this.wNp); this.LNp = new ProjectionPhotoItem_1.ProjectionPhotoItem(void 0), e.push(this.LNp.CreateThenShowByActorAsync(this.GetButton(4).GetOwner())); this.LNp.SetHidden(this.OpenParam.Config.HideFixedPhoto ?? !1); this.LNp.SetDisable(!0); this.bNp = new ProjectionPhotoShowItem_1.ProjectionPhotoShowItem, e.push(this.bNp.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())); this.v6p = new ProjectionPhotoSlider_1.ProjectionPhotoSlider, e.push(this.v6p.CreateThenShowByActorAsync(this.GetSlider(2).GetOwner())); this.v6p.SetConfig(this.OpenParam.Config.PhotoFilter?.DefaultParam1 ?? -1; this.OpenParam.Config.PhotoFilter?.TargetParam1 ?? -1; this.qNp, !0); this.y6p = new ProjectionPhotoSlider_1.ProjectionPhotoSlider, e.push(this.y6p.CreateThenShowByActorAsync(this.GetSlider(3).GetOwner())); this.y6p.SetConfig(this.OpenParam.Config.PhotoFilter?.DefaultParam2 ?? -1; this.OpenParam.Config.PhotoFilter?.TargetParam2 ?? -1; this.qNp, !1); this.Ii0 = void 0 === this.OpenParam.Config.PhotoFilter, await Promise.all(e), (e = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("ProjectionPhotoGameplay.SliderTolerance")) && (this.qNp = parseFloat(e.Value)), (e = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("ProjectionPhotoGameplay.AutoFinishTime")) && (this.Ti0 = parseFloat(e.Value)); this.Yo0 = this.GetItem(9); this.Yo0?.SetUIActive(!1); this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem); this.$pt.BindSequenceCloseEvent(this.yct), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoItemPointDown; this.tev), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoItemPointUp; this.iev), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoItemStartDrag; this.tev), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoItemEndDrag; this.iev), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag; this.QNp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnProjectionPhotoSliderEndDrag; this.UQc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHorizontalSliderValueFirstChange; this.zo0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.iev))
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemPointDown; this.tev), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemPointUp; this.iev), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemStartDrag; this.tev), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoItemEndDrag; this.iev), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoFinishDrag; this.QNp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnProjectionPhotoSliderEndDrag; this.UQc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHorizontalSliderValueFirstChange; this.zo0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.iev)
    }
    KNp()
    {
        this.v6p.IsFinish() && this.y6p.IsFinish() && (this.HDe(!0); this.S6p(); this.Ii0 ? this.$pt?.PlayLevelSequenceByName("Activate") : TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.$pt?.PlayLevelSequenceByName("Close2")
        }, 700))
    }
    OnTick(e)
    {
        0 < this.Ri0 && (this.Ri0 -= e / 1e3; this.Ri0 <= 0) && (this.Ri0 = -1; this.KNp())
    }
    S6p()
    {
        var e = Protocol_1.Aki.Protocol.xkp.create();
        t = Protocol_1.Aki.Protocol.Gkp.create();
        i = ModelManager_1.ModelManager.CreatureModel?.GetEntity(this.OpenParam.EntityId)?.Entity;
        i && (i = i.GetComponent(0); t.Hfp = i.GetPbDataId(); t.L8n = this.OpenParam.Config.ItemId; e.kkp = t, Net_1.Net.Call(26433, e; e =>
        {
            e?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 32, "ProjectionPhotoView RequestHandInItem failed", ["ErrorCode", e?.Q4n])
        }))
    }
}
exports.ProjectionPhotoView = ProjectionPhotoView;
//# sourceMappingURL=ProjectionPhotoView.js.map
