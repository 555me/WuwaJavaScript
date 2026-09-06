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
        this.BBS = void 0;
        this.xBS = void 0;
        this.$Qr = void 0;
        this.Cwm = void 0;
        this.$pt = void 0;
        this.kBS = TickSystem_1.TickSystem.InvalidId;
        this.GBS = !1;
        this.OBS = 0;
        this.qBS = 0;
        this.FBS = EBubblePriority.None;
        this.NBS = void 0;
        this.VBS = void 0;
        this.HBS = i =>
        {
            var t = DangoBrawlBackpackTalkController.jBS;
            0 < this.qBS && t >= this.qBS && (this.qBS = 0; this.$BS()), void 0 === this.Cwm || t - this.OBS < this.Cwm.ShopTipsTalkGapTime || (this.OBS = t; this.WBS(this.$Qr?.ShopTipsTalkIdList, EBubblePriority.Tips; this.$Qr?.ShopTipsTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? ""))
        };
        this.VPC = (i, t, e) =>
        {
            0 === t && (this.OBS = DangoBrawlBackpackTalkController.jBS)
        };
        this.KBS = (i, t) =>
        {
            i === DangoBrawlDefine_1.EDangoBrawlFightState.Matching && this.WBS(this.$Qr?.ShopTrashTalkIdList, EBubblePriority.Trash; this.$Qr?.ShopTrashTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? "")
        };
        this.QBS = () =>
        {
            0 < this.Wim.FightersServerData.GetCostDelta() && this.WBS(this.$Qr?.ShopCostUpTalkIdList, EBubblePriority.CostUp; this.$Qr?.ShopCostUpTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? "")
        };
        this.Xwv = (i, t, e, s) =>
        {
            this.McM(e)
        };
        this.GxS = (i, t, e, s, r, o) =>
        {
            this.McM(e)
        }
    }
    static get jBS()
    {
        return Date.now()
    }
    Init(i, t, e, s, r, o)
    {
        s <= 0 || (this.Wim = i; this.BBS = t; this.xBS = e; this.$pt = r; this.NBS = o; this.$Qr = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(s); this.Cwm = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(this.Wim.Id); i = this.$Qr?.ShopIdleSpineAnim, void 0 !== this.NBS && this.NBS.IsValid() && i && this.NBS.SetAnimation(0, i, !0); this.OBS = DangoBrawlBackpackTalkController.jBS; this.kBS = TickSystem_1.TickSystem.Add(this.HBS, "DangoBrawlShopIdleTalk", 0, !0, 0, !0)?.Id ?? TickSystem_1.TickSystem.InvalidId, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlFightStateModify; this.KBS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady; this.QBS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.GxS), InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit("UI左键点击"; this.VPC))
    }
    Destroy()
    {
        TickSystem_1.TickSystem.Remove(this.kBS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlFightStateModify; this.KBS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady; this.QBS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.GxS), InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit("UI左键点击"; this.VPC);
        this.qBS = 0;
        this.$pt = void 0;
        this.FBS = EBubblePriority.None;
        this.GBS = !1;
        this.NBS = void 0;
        this.VBS = void 0
    }
    McM(i)
    {
        i = DangoBrawlItemById_1.configDangoBrawlItemById.GetConfig(i);
        void 0 === i || void 0 === this.Cwm || i.Quality < this.Cwm.ShopWeaponTalkQuality || this.WBS(this.$Qr?.ShopWeaponTalkIdList, EBubblePriority.Weapon; this.$Qr?.ShopWeaponTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? "")
    }
    WBS(i, t; e = ""; s = "")
    {
        t >= this.FBS ? (t > EBubblePriority.Tips && (this.GBS = !1); this.XBS(i, t, e, s)) : t === EBubblePriority.Tips && (this.GBS = !0)
    }
    YBS()
    {
        this.FBS = EBubblePriority.None;
        this.GBS && (this.GBS = !1; this.XBS(this.$Qr?.ShopTipsTalkIdList, EBubblePriority.Tips; this.$Qr?.ShopTipsTalkSpineAnim ?? ""; this.$Qr?.ShopIdleSpineAnim ?? ""))
    }
    XBS(i, t; e = ""; s = "")
    {
        var r;
        void 0 === i || i.length <= 0 || void 0 !== (i = MathUtils_1.MathUtils.GetRandomItem(i)) && (void 0 === (r = DangoTrashTalkById_1.configDangoTrashTalkById.GetConfig(i)) ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "[ShopTalk] ConfigDangoTrashTalk 不存在", ["talkId", i], ["priority", t]) : (r.AudioEvent && AudioSystem_1.AudioSystem.PostEvent(r.AudioEvent); this.zBS(r.Textkey, t); this.JBS(e, s)))
    }
    zBS(i, t)
    {
        this.FBS = t, LguiUtil_1.LguiUtil.SetLocalTextNew(this.xBS, i);
        this.BBS.SetUIActive(!0);
        this.qBS = 0;
        this.$pt?.PlaySequenceAsync(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBubbleIn, new CustomPromise_1.CustomPromise).then(() =>
        {
            this.qBS = DangoBrawlBackpackTalkController.jBS + DangoBrawlDefine_1.DangoBrawlConst.ShopTalkBubbleDurationMs
        })
    }
    JBS(i, t)
    {
        void 0 !== this.NBS && this.NBS.IsValid() && i && (this.VBS = this.NBS.SetAnimation(0, i, !1); this.VBS?.SetMixDuration(.3); this.VBS?.AnimationComplete.Add(i =>
        {
            i === this.VBS && (t && (this.NBS?.SetAnimation(0, t, !0))?.SetMixDuration(.3); this.VBS = void 0)
        }))
    }
    $BS()
    {
        this.$pt?.PlaySequenceAsync(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBubbleOut, new CustomPromise_1.CustomPromise).then(() =>
        {
            this.BBS.SetUIActive(!1);
            this.YBS()
        })
    }
}
exports.DangoBrawlBackpackTalkController = DangoBrawlBackpackTalkController;
//# sourceMappingURL=DangoBrawlBackpackTalkController.js.map
