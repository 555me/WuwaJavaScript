"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeSubViewEvent = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
GenericScrollViewNew_1 = require("../../../../../../Util/ScrollView/GenericScrollViewNew");
RoverlikeEventChoiceItem_1 = require("../Item/RoverlikeEventChoiceItem");
RoverlikeActionSubViewBase_1 = require("../RoverlikeActionSubViewBase");
class RoverlikeSubViewEvent extends RoverlikeActionSubViewBase_1.RoverlikeActionSubViewBase
{
    constructor()
    {
        super(...arguments);
        this.DUv = void 0;
        this.AUv = 0;
        this.UUv = [];
        this.IDu = -1;
        this.Qho = () =>
        {
            this.TryInteractAction(() =>
            {
                this.IDu < 0 || ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueEventSelectRequest(this.AUv; this.IDu; e =>
                {
                    e && ControllerHolder_1.ControllerHolder.RoverlikeController.FinishActionSubView(this.IncId)
                })
            })
        };
        this.kUv = e =>
        {
            e.ConfigId !== this.IDu && (this.IDu = e.ConfigId; this.GUv(); this.Svt())
        };
        this.qUv = () =>
        {
            var e = new RoverlikeEventChoiceItem_1.RoverlikeEventChoiceItem;
            return e.BindOnItemSelect(this.kUv), e
        };
        this.BZy = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "RoverlikeEvent")
        }
    }
    get SubViewType()
    {
        return 5
    }
    get ResourceId()
    {
        return "UiItem_RoverlikeGameEvent"
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIScrollViewWithScrollbarComponent]];
        this.BtnBindInfo = [[2;
this.Qho]]
    }
    OnStart()
    {
        this.DUv = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3); this.qUv; this.GetItem(1).GetOwner())
    }
    OnBeforeDestroy()
    {
        this.UUv.length = 0;
        this.IDu = -1;
        this.AUv = 0
    }
    BUv()
    {
        if (0 !== this.UUv.length)
        {
            var e = [];
            for (const i of this.UUv)
            {
                var t = {
                    ConfigId: i
                };
                e.push(t)
            }
            this.DUv.RefreshByData(e; this.BZy, !0)
        }
    }
    GUv()
    {
        var e = this.UUv.indexOf(this.IDu);
        0 <= e && this.DUv.SelectGridProxy(e)
    }
    Svt()
    {
        this.GetButton(2)?.SetSelfInteractive(0 <= this.IDu)
    }
    OnRefreshSubView()
    {
        var e = this.OpenParam;
        e && 0 !== e.ChoiceList.length && (this.AUv = e.EventIncId; this.UUv = e.ChoiceList; this.IDu = -1; this.BUv(); this.Svt())
    }
}
exports.RoverlikeSubViewEvent = RoverlikeSubViewEvent;
//# sourceMappingURL=RoverlikeSubViewEvent.js.map
