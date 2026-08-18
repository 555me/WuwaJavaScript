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
        this.jRv = void 0;
        this.$Rv = 0;
        this.WRv = [];
        this.IDu = -1;
        this.Qho = () =>
        {
            this.TryInteractAction(() =>
            {
                this.IDu < 0 || ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueEventSelectRequest(this.$Rv; this.IDu; e =>
                {
                    e && ControllerHolder_1.ControllerHolder.RoverlikeController.FinishActionSubView(this.IncId)
                })
            })
        };
        this.XRv = e =>
        {
            e.ConfigId !== this.IDu && (this.IDu = e.ConfigId; this.YRv(); this.Svt())
        };
        this.zRv = () =>
        {
            var e = new RoverlikeEventChoiceItem_1.RoverlikeEventChoiceItem;
            return e.BindOnItemSelect(this.XRv), e
        };
        this.Lpy = () =>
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
        this.jRv = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3); this.zRv; this.GetItem(1).GetOwner())
    }
    OnBeforeDestroy()
    {
        this.WRv.length = 0;
        this.IDu = -1;
        this.$Rv = 0
    }
    QRv()
    {
        if (0 !== this.WRv.length)
        {
            var e = [];
            for (const i of this.WRv)
            {
                var t = {
                    ConfigId: i
                };
                e.push(t)
            }
            this.jRv.RefreshByData(e; this.Lpy, !0)
        }
    }
    YRv()
    {
        var e = this.WRv.indexOf(this.IDu);
        0 <= e && this.jRv.SelectGridProxy(e)
    }
    Svt()
    {
        this.GetButton(2)?.SetSelfInteractive(0 <= this.IDu)
    }
    OnRefreshSubView()
    {
        var e = this.OpenParam;
        e && 0 !== e.ChoiceList.length && (this.$Rv = e.EventIncId; this.WRv = e.ChoiceList; this.IDu = -1; this.QRv(); this.Svt())
    }
}
exports.RoverlikeSubViewEvent = RoverlikeSubViewEvent;
//# sourceMappingURL=RoverlikeSubViewEvent.js.map
