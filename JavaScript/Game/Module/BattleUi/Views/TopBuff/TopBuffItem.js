"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TopBuffItem = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
VisibleStateUtil_1 = require("../../VisibleStateUtil");
BattleUiTweenAnimPlayer_1 = require("../BattleUiTweenAnimPlayer");
class TopBuffItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.InnerVisibleState = 1;
        this.TweenAnimPlayer = void 0
    }
    SetActive(e)
    {

        this.GetVisible() !== e ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "不要直接调用SetActive, 请调用SetVisible") : super.SetActive(e)
    }
    SetVisible(e, i)
    {

        var t = this.GetVisible();
        e = (this.rJe(e, i); this.GetVisible());
        t !== e && this.SetActive(e)
    }
    rJe(e, i)
    {

        this.InnerVisibleState = VisibleStateUtil_1.VisibleStateUtil.SetVisible(this.InnerVisibleState, i, e)
    }
    GetVisible()
    {

        return 0 === this.InnerVisibleState
    }
    InitTweenAnim(e)
    {

        this.TweenAnimPlayer || (this.TweenAnimPlayer = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer);
        this.TweenAnimPlayer.InitTweenAnim(e; this.GetItem(e))
    }
    PlayTweenAnim(e)
    {

        this.TweenAnimPlayer?.PlayTweenAnim(e)
    }
    StopTweenAnim(e)
    {

        this.TweenAnimPlayer?.StopTweenAnim(e)
    }
    ClearAllTweenAnim()
    {

        this.TweenAnimPlayer?.Clear()
    }
    SetTweenTimeScale(e, i)
    {

        this.TweenAnimPlayer?.SetTweenTimeScale(e, i)
    }
}
exports.TopBuffItem = TopBuffItem;
//# sourceMappingURL=TopBuffItem.js.map
