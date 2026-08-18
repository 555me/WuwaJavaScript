"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeBlessingReplaceView = void 0;
const UE = require("ue");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
RoverlikeBlessingCardItem_1 = require("../Card/RoverlikeBlessingCardItem");
RoverlikeActionViewBase_1 = require("./RoverlikeActionViewBase");
class RoverlikeBlessingReplaceView extends RoverlikeActionViewBase_1.RoverlikeActionViewBase
{
    constructor()
    {
        super(...arguments);
        this.CurBlessingItem = void 0;
        this.NewBlessingItem = void 0;
        this.pDe = void 0;
        this.CRv = () =>
        {
            this.TryInteractAction(() =>
            {
                this.pDe?.OnConfirm?.();
                this.CloseMe()
            })
        };
        this.pRv = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [3, UE.UIButtonComponent], [2, UE.UIButtonComponent], [4, UE.UIText]];
        this.BtnBindInfo = [[3;
this.CRv], [2;
this.pRv]]
    }
    async OnBeforeStartAsync()
    {
        this.CurBlessingItem = new RoverlikeBlessingCardItem_1.RoverlikeBlessingCardItem;
        this.NewBlessingItem = new RoverlikeBlessingCardItem_1.RoverlikeBlessingCardItem, await Promise.all([this.CurBlessingItem.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.NewBlessingItem.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())])
    }
    yRv()
    {
        var e, i;
        this.pDe && (i = 0 === this.pDe.Type; e = {
            BlessId: this.pDe.CurBlessId,
            AllowToggleInteract: !1
        }; i = {
            BlessId: this.pDe.NewBlessId,
            AllowToggleInteract: !1,
            ShowRecommend: !i
        }; this.CurBlessingItem?.Refresh(e, !1, 0); this.NewBlessingItem?.Refresh(i, !1, 1))
    }
    OnBeforeShow()
    {
        this.CurBlessingItem?.RefreshDescMode();
        this.NewBlessingItem?.RefreshDescMode()
    }
    OnStart()
    {
        var e = this.OpenParam;
        e && (this.pDe = e; this.yRv(); e = 1 === e.Type ? "RoverRogue_BlessingUpgrade" : "RoverRogue_BlessingReplace", LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e))
    }
    OnBeforeDestroy()
    {
        this.pDe = void 0
    }
}
exports.RoverlikeBlessingReplaceView = RoverlikeBlessingReplaceView;
//# sourceMappingURL=RoverlikeBlessingReplaceView.js.map
