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
        this.a$S = void 0;
        this.h$S = void 0;
        this.$Qr = void 0;
        this.Cwm = void 0;
        this.$pt = void 0;
        this.l$S = TickSystem_1.TickSystem.InvalidId;
        this._$S = !1;
        this.u$S = 0;
        this.c$S = 0;
        this.d$S = EBubblePriority.None;
        this.m$S = void 0;
        this.g$S = void 0;
        this.f$S = i =>
        {
            var t = DangoBrawlBackpackTalkController.C$S;
            0 < this.c$S && t >= this.c$S && (this.c$S = 0; this.p$S()), void 0 === this.Cwm || t - this.u$S < this.Cwm.ShopTipsTalkGapTime || (this.u$S = t; this.v$S(this.$Qr?.ShopTipsTalkIdList, EBubblePriority.Tips; this.$Qr?.ShopTipsTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? ""))
        };
        this.VPC = (i, t, e) =>
        {
            0 === t && (this.u$S = DangoBrawlBackpackTalkController.C$S)
        };
        this.y$S = (i, t) =>
        {
            i === DangoBrawlDefine_1.EDangoBrawlFightState.Matching && this.v$S(this.$Qr?.ShopTrashTalkIdList, EBubblePriority.Trash; this.$Qr?.ShopTrashTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? "")
        };
        this.S$S = () =>
        {
            0 < this.Wim.FightersServerData.GetCostDelta() && this.v$S(this.$Qr?.ShopCostUpTalkIdList, EBubblePriority.CostUp; this.$Qr?.ShopCostUpTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? "")
        };
        this.Xwv = (i, t, e, s) =>
        {
            this.JbM(e)
        };
        this._WS = (i, t, e, s, r, o) =>
        {
            this.JbM(e)
        }
    }
    static get C$S()
    {
        return Date.now()
    }
    Init(i, t, e, s, r, o)
    {
        s <= 0 || (this.Wim = i; this.a$S = t; this.h$S = e; this.$pt = r; this.m$S = o; this.$Qr = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(s); this.Cwm = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(this.Wim.Id); i = this.$Qr?.ShopIdleSpineAnim, void 0 !== this.m$S && this.m$S.IsValid() && i && this.m$S.SetAnimation(0, i, !0); this.u$S = DangoBrawlBackpackTalkController.C$S; this.l$S = TickSystem_1.TickSystem.Add(this.f$S, "DangoBrawlShopIdleTalk", 0, !0, 0, !0)?.Id ?? TickSystem_1.TickSystem.InvalidId, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlFightStateModify; this.y$S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady; this.S$S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this._WS), InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit("UI左键点击"; this.VPC))
    }
    Destroy()
    {
        TickSystem_1.TickSystem.Remove(this.l$S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlFightStateModify; this.y$S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady; this.S$S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this._WS), InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit("UI左键点击"; this.VPC);
        this.c$S = 0;
        this.$pt = void 0;
        this.d$S = EBubblePriority.None;
        this._$S = !1;
        this.m$S = void 0;
        this.g$S = void 0
    }
    JbM(i)
    {
        i = DangoBrawlItemById_1.configDangoBrawlItemById.GetConfig(i);
        void 0 === i || void 0 === this.Cwm || i.Quality < this.Cwm.ShopWeaponTalkQuality || this.v$S(this.$Qr?.ShopWeaponTalkIdList, EBubblePriority.Weapon; this.$Qr?.ShopWeaponTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? "")
    }
    v$S(i, t; e = ""; s = "")
    {
        t >= this.d$S ? (t > EBubblePriority.Tips && (this._$S = !1); this.M$S(i, t, e, s)) : t === EBubblePriority.Tips && (this._$S = !0)
    }
    E$S()
    {
        this.d$S = EBubblePriority.None;
        this._$S && (this._$S = !1; this.M$S(this.$Qr?.ShopTipsTalkIdList, EBubblePriority.Tips; this.$Qr?.ShopTipsTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? ""))
    }
    M$S(i, t; e = ""; s = "")
    {
        var r;
        void 0 === i || i.length <= 0 || void 0 !== (i = MathUtils_1.MathUtils.GetRandomItem(i)) && (void 0 === (r = DangoTrashTalkById_1.configDangoTrashTalkById.GetConfig(i)) ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "[ShopTalk] ConfigDangoTrashTalk 不存在", ["talkId", i], ["priority", t]) : (r.AudioEvent && AudioSystem_1.AudioSystem.PostEvent(r.AudioEvent); this.I$S(r.Textkey, t); this.T$S(e, s)))
    }
    I$S(i, t)
    {
        this.d$S = t, LguiUtil_1.LguiUtil.SetLocalTextNew(this.h$S, i);
        this.a$S.SetUIActive(!0);
        this.c$S = 0;
        this.$pt?.PlaySequenceAsync(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBubbleIn, new CustomPromise_1.CustomPromise).then(() =>
        {
            this.c$S = DangoBrawlBackpackTalkController.C$S + DangoBrawlDefine_1.DangoBrawlConst.ShopTalkBubbleDurationMs
        })
    }
    T$S(i, t)
    {
        void 0 !== this.m$S && this.m$S.IsValid() && i && (this.g$S = this.m$S.SetAnimation(0, i, !1); this.g$S?.SetMixDuration(.3); this.g$S?.AnimationComplete.Add(i =>
        {
            i === this.g$S && (t && (this.m$S?.SetAnimation(0, t, !0))?.SetMixDuration(.3); this.g$S = void 0)
        }))
    }
    p$S()
    {
        this.$pt?.PlaySequenceAsync(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBubbleOut, new CustomPromise_1.CustomPromise).then(() =>
        {
            this.a$S.SetUIActive(!1);
            this.E$S()
        })
    }
}
exports.DangoBrawlBackpackTalkController = DangoBrawlBackpackTalkController;
//# sourceMappingURL=DangoBrawlBackpackTalkController.js.map
