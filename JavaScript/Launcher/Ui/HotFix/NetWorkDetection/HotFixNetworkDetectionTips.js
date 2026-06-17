"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HotFixNetworkDetectionTips = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
LaunchComponentsAction_1 = require("../../LaunchComponentsAction");
HotFixManager_1 = require("../HotFixManager");
class HotFixNetworkDetectionTips extends LaunchComponentsAction_1.LaunchComponentsAction
{

    constructor()
    {

        super(...arguments);
        this.Cve = void 0;
        this.jgc = void 0;
        this.ybc = 0
    }
    InitTickManager(t)
    {

        this.Cve = new UE.KuroTickManager(t, "HotFixNetworkDetectionTips")
    }
    OnShow()
    {

        this.SetTextureIconActive(!0);
        this.SequencePlayer?.PlaySequence("Loop")
    }
    OnBeforeDestroy()
    {

        this.Cve && (this.Sbc(); this.Cve = void 0)
    }
    SetTextureIconActive(t)
    {

        this.GetTexture(1)?.SetUIActive(t)
    }
    SetTipsText(t)
    {

        this.GetText(0)?.SetText(t)
    }
    SetTipsLocalText(t)
    {

        HotFixManager_1.HotFixManager.SetLocalText(this.GetText(0), t)
    }
    ShowTip(t)
    {

        this.SetTipsLocalText(t);
        this.SetActive(!0);
        this.SetTextureIconActive(!1);
        this.Sbc();
        this.jgc = t =>
        {

            this.ybc += t, 1.2 < this.ybc && (this.SetActive(!1); this.Sbc())
        };
        this.Cve.AddTick(0, (0, puerts_1.toManualReleaseDelegate)(this.jgc))
    }
    Sbc()
    {

        void 0 !== this.jgc && (this.Cve.RemoveTick(0), (0, puerts_1.releaseManualReleaseDelegate)(this.jgc); this.jgc = void 0);
        this.ybc = -1
    }
}
exports.HotFixNetworkDetectionTips = HotFixNetworkDetectionTips;
//# sourceMappingURL=HotFixNetworkDetectionTips.js.map
