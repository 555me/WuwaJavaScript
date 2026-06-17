"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RewardTakeComponent = void 0;
const UiNavigationNewController_1 = require("../New/UiNavigationNewController");
HotKeyComponent_1 = require("./HotKeyComponent");
class RewardTakeComponent extends HotKeyComponent_1.HotKeyComponent
{

    constructor()
    {

        super(...arguments);
        this.N5_ = 0;
        this.Nxo = void 0;
        this.XIp = void 0
    }
    SetDataCallback(t)
    {

        this.XIp = t
    }
    OnPress(t)
    {

        var e;
        this.Nxo && (e = this.Nxo.GetBehaviorComponent().RootUIComp, UiNavigationNewController_1.UiNavigationNewController.SimulateClickItem(e))
    }
    OnRefreshSelfHotKeyState(t)
    {

        var e = this.GetBindButtonTag();
        if (e)
        {

            var i = this.XIp ? this.XIp() : 0;
            if (i <= 0) this.SetVisibleMode(2, !1);
            else
            {

                if (this.N5_ <= 0)
                {

                    this.SetVisibleMode(2, !1);
                    var s, o;
                    t = t.GetActiveListenerListByTag(e);
                    if (t.length <= 0) return;
                    for ([s, o] of t.entries())
                    {

                        var r = o.GetOwner();
                        if (this.IsLinkListener(r))
                        {

                            this.N5_ = s + 1;
                            this.Nxo = o;
                            break
                        }
                    }
                }
                this.SetVisibleMode(2; this.N5_ === i)
            }
        }
        else this.SetVisibleMode(2, !1)
    }
    OnClear()
    {

        super.OnClear();
        this.XIp = void 0;
        this.N5_ = 0;
        this.Nxo = void 0
    }
}
exports.RewardTakeComponent = RewardTakeComponent;
//# sourceMappingURL=RewardTakeComponent.js.map
