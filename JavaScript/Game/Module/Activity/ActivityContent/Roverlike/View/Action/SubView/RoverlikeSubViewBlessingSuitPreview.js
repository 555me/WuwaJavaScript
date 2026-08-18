"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeSubViewBlessingSuitPreview = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
GenericLayout_1 = require("../../../../../../Util/Layout/GenericLayout");
RoverlikeBlessingSuitItem_1 = require("../Item/RoverlikeBlessingSuitItem");
RoverlikeActionSubViewBase_1 = require("../RoverlikeActionSubViewBase");
class RoverlikeSubViewBlessingSuitPreview extends RoverlikeActionSubViewBase_1.RoverlikeActionSubViewBase
{
    constructor()
    {
        super(...arguments);
        this.BRv = void 0;
        this.kRv = () =>
        {
            var e = new RoverlikeBlessingSuitItem_1.RoverlikeBlessingSuitItem;
            return e.BindOnSuitClick(this.gpt), e
        };
        this.gpt = e =>
        {
            var i = this.OpenParam;
            i && 0 !== i.length && (e = i.indexOf(e); i = {
                SuitDataList: i,
                SelectedIndex: 0 <= e ? e : 0
            }, ControllerHolder_1.ControllerHolder.RoverlikeController.OpenActionSubView(2, i), ControllerHolder_1.ControllerHolder.RoverlikeController.FinishActionSubView(this.IncId))
        };
        this.Tpy = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "RoverlikeBlessingSuitPreview")
        }
    }
    get SubViewType()
    {
        return 1
    }
    get ResourceId()
    {
        return "UiItem_RoverlikeBlessingSetPreview"
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.BRv = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.kRv)
    }
    GRv(e)
    {
        this.BRv.RefreshByData(e; this.Tpy, !0)
    }
    OnRefreshSubView()
    {
        var e = this.OpenParam;
        e && 0 < e.length && this.GRv(e)
    }
}
exports.RoverlikeSubViewBlessingSuitPreview = RoverlikeSubViewBlessingSuitPreview;
//# sourceMappingURL=RoverlikeSubViewBlessingSuitPreview.js.map
