"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GenericPromptView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    PriorityQueue_1 = require("../../../Core/Container/PriorityQueue"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase"),
    PromptForFloatLineView_1 = require("./GenericPromptSubViews/PromptForFloatLineView");
class GenericPromptView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.E7 = (e, t) => {
                var i = ConfigManager_1.ConfigManager.GenericPromptConfig,
                    e = i.GetPriority(e);
                return i.GetPriority(t) - e
            }, this.CanCancelPromptMap = new Map, this.eJt = new PriorityQueue_1.PriorityQueue(this.E7), this
            .tJt = void 0, this.iJt = e => {
                e.PromptKey && this.CanCancelPromptMap.set(e.PromptKey, e), this.eJt.Push(e), this.oJt()
            }, this.nbu = e => {
                var t = this.CanCancelPromptMap.get(e);
                t ? (this.eJt.Remove(t), this.CanCancelPromptMap.delete(e)) : this.tJt?.ParamHub?.PromptKey &&
                    this.tJt?.ParamHub?.PromptKey === e && this.tJt.HideView()
            }, this.rJt = e => {
                this.eJt.Empty || (Log_1.Log.CheckInfo() && Log_1.Log.Info("GenericPrompt", 10, "获取下一个显示数据"),
                    this.oJt())
            }, this.OnPreparePhotoScreenShot = () => {
                this.tJt?.IsShowOrShowing && (this.tJt?.GetRootItem()
                    ?.SetUIActive(!1), this.tJt?.SetActive(!1))
            }, this.GTm = (e, t, i) => {
                this.iJt({
                    TypeId: e,
                    MainTextObj: "" === t ? void 0 : {
                        Params: [],
                        TextKey: t
                    },
                    MainTextParams: i
                })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.tJt = new PromptForFloatLineView_1.PromptForFloatLineView, this.tJt.SetHideCallback(this.rJt),
            await this.tJt.CreateByActorAsync(this.GetItem(1)
                .GetOwner()), this.nJt()
    }
    OnTick(e) {
        this.tJt.Tick(e)
    }
    OnBeforeDestroy() {
        this.tJt.SetHideCallback(void 0), this.eJt.Clear(), this.CanCancelPromptMap.clear()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InsertFloatTips, this.iJt), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.RemoveFloatTips, this.nbu), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnPreparePhotoScreenShot, this.OnPreparePhotoScreenShot), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CsNotifyShowTips, this.GTm)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InsertFloatTips, this.iJt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.RemoveFloatTips, this.nbu), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnPreparePhotoScreenShot, this.OnPreparePhotoScreenShot),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsNotifyShowTips, this.GTm)
    }
    nJt() {
        var e, t = ConfigManager_1.ConfigManager.GenericPromptConfig.GetPromptTypeInfo(9);
        0 !== t.OffsetY && (e = this.GetItem(0))
            .SetAnchorOffsetY(e.GetAnchorOffsetY() + t.OffsetY)
    }
    sJt(e) {
        this.tJt.SetPromptHub(e), this.tJt.ShowView()
    }
    oJt() {
        var e = this.eJt.Pop();
        e.PromptKey && this.CanCancelPromptMap.delete(e.PromptKey), this.sJt(e)
    }
}
exports.GenericPromptView = GenericPromptView;
//# sourceMappingURL=GenericPromptView.js.map
