"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBackpackTalkController = exports.EBubblePriority = void 0;
const AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../../../Core/Common/Log");
DangoBrawlItemById_1 = require("../../../../../../../Core/Define/ConfigQuery/DangoBrawlItemById");
DangoTrashTalkById_1 = require("../../../../../../../Core/Define/ConfigQuery/DangoTrashTalkById");
TickSystem_1 = require("../../../../../../../Core/Tick/TickSystem");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
InputDistributeController_1 = require("../../../../../../Ui/InputDistribute/InputDistributeController");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
var EBubblePriority;
! function (i)
{
    i[i.None = 0] = "None";
    i[i.Tips = 1] = "Tips";
    i[i.Trash = 2] = "Trash";
    i[i.Weapon = 2] = "Weapon";
    i[i.CostUp = 3] = "CostUp"
}(EBubblePriority = exports.EBubblePriority || (exports.EBubblePriority = {}));
class DangoBrawlBackpackTalkController
{
    constructor()
    {
        this.Wim = void 0;
        this._sM = void 0;
        this.usM = void 0;
        this.$Qr = void 0;
        this.Cwm = void 0;
        this.$pt = void 0;
        this.csM = TickSystem_1.TickSystem.InvalidId;
        this.dsM = !1;
        this.msM = 0;
        this.gsM = 0;
        this.fsM = EBubblePriority.None;
        this.CsM = void 0;
        this.psM = void 0;
        this.vsM = i =>
        {
            var t = DangoBrawlBackpackTalkController.ysM;
            0 < this.gsM && t >= this.gsM && (this.gsM = 0; this.SsM()), void 0 === this.Cwm || t - this.msM < this.Cwm.ShopTipsTalkGapTime || (this.msM = t; this.MsM(this.$Qr?.ShopTipsTalkIdList, EBubblePriority.Tips; this.$Qr?.ShopTipsTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? ""))
        };
        this.VPC = (i, t, e) =>
        {
            0 === t && (this.msM = DangoBrawlBackpackTalkController.ysM)
        };
        this.EsM = (i, t) =>
        {
            i === DangoBrawlDefine_1.EDangoBrawlFightState.Matching && this.MsM(this.$Qr?.ShopTrashTalkIdList, EBubblePriority.Trash; this.$Qr?.ShopTrashTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? "")
        };
        this.IsM = () =>
        {
            0 < this.Wim.FightersServerData.GetCostDelta() && this.MsM(this.$Qr?.ShopCostUpTalkIdList, EBubblePriority.CostUp; this.$Qr?.ShopCostUpTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? "")
        };
        this.Xwv = (i, t, e, s) =>
        {
            this.x6M(e)
        };
        this.daM = (i, t, e, s, r, o) =>
        {
            this.x6M(e)
        }
    }
    static get ysM()
    {
        return Date.now()
    }
    Init(i, t, e, s, r, o)
    {
        s <= 0 || (this.Wim = i; this._sM = t; this.usM = e; this.$pt = r; this.CsM = o; this.$Qr = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(s); this.Cwm = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(this.Wim.Id); i = this.$Qr?.ShopIdleSpineAnim, void 0 !== this.CsM && this.CsM.IsValid() && i && this.CsM.SetAnimation(0, i, !0); this.msM = DangoBrawlBackpackTalkController.ysM; this.csM = TickSystem_1.TickSystem.Add(this.vsM, "DangoBrawlShopIdleTalk", 0, !0, 0, !0)?.Id ?? TickSystem_1.TickSystem.InvalidId, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlFightStateModify; this.EsM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady; this.IsM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.daM), InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit("UI左键点击"; this.VPC))
    }
    Destroy()
    {
        TickSystem_1.TickSystem.Remove(this.csM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlFightStateModify; this.EsM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady; this.IsM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.daM), InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit("UI左键点击"; this.VPC);
        this.gsM = 0;
        this.$pt = void 0;
        this.fsM = EBubblePriority.None;
        this.dsM = !1;
        this.CsM = void 0;
        this.psM = void 0
    }
    x6M(i)
    {
        i = DangoBrawlItemById_1.configDangoBrawlItemById.GetConfig(i);
        void 0 === i || void 0 === this.Cwm || i.Quality < this.Cwm.ShopWeaponTalkQuality || this.MsM(this.$Qr?.ShopWeaponTalkIdList, EBubblePriority.Weapon; this.$Qr?.ShopWeaponTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? "")
    }
    MsM(i, t; e = ""; s = "")
    {
        t >= this.fsM ? (t > EBubblePriority.Tips && (this.dsM = !1); this.TsM(i, t, e, s)) : t === EBubblePriority.Tips && (this.dsM = !0)
    }
    RsM()
    {
        this.fsM = EBubblePriority.None;
        this.dsM && (this.dsM = !1; this.TsM(this.$Qr?.ShopTipsTalkIdList, EBubblePriority.Tips; this.$Qr?.ShopTipsTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? ""))
    }
    TsM(i, t; e = ""; s = "")
    {
        var r;
        void 0 === i || i.length <= 0 || void 0 !== (i = MathUtils_1.MathUtils.GetRandomItem(i)) && (void 0 === (r = DangoTrashTalkById_1.configDangoTrashTalkById.GetConfig(i)) ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "[ShopTalk] ConfigDangoTrashTalk 不存在", ["talkId", i], ["priority", t]) : (r.AudioEvent && AudioSystem_1.AudioSystem.PostEvent(r.AudioEvent); this.wsM(r.Textkey, t); this.LsM(e, s)))
    }
    wsM(i, t)
    {
        this.fsM = t, LguiUtil_1.LguiUtil.SetLocalTextNew(this.usM, i);
        this._sM.SetUIActive(!0);
        this.gsM = 0;
        this.$pt?.PlaySequenceAsync(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBubbleIn, new CustomPromise_1.CustomPromise).then(() =>
        {
            this.gsM = DangoBrawlBackpackTalkController.ysM + DangoBrawlDefine_1.DangoBrawlConst.ShopTalkBubbleDurationMs
        })
    }
    LsM(i, t)
    {
        void 0 !== this.CsM && this.CsM.IsValid() && i && (this.psM = this.CsM.SetAnimation(0, i, !1); this.psM?.SetMixDuration(.3); this.psM?.AnimationComplete.Add(i =>
        {
            i === this.psM && (t && (this.CsM?.SetAnimation(0, t, !0))?.SetMixDuration(.3); this.psM = void 0)
        }))
    }
    SsM()
    {
        this.$pt?.PlaySequenceAsync(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBubbleOut, new CustomPromise_1.CustomPromise).then(() =>
        {
            this._sM.SetUIActive(!1);
            this.RsM()
        })
    }
}
exports.DangoBrawlBackpackTalkController = DangoBrawlBackpackTalkController;
//# sourceMappingURL=DangoBrawlBackpackTalkController.js.map
