"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlLevelBgItem = exports.EBgItemComponent = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer");
LoadAsyncPromise_1 = require("../../../../../UiComponent/LoadAsyncPromise");
var EBgItemComponent;
! function (i)
{
    i[i.SprLevelNum = 0] = "SprLevelNum";
    i[i.RoleSpine = 1] = "RoleSpine"
}(EBgItemComponent = exports.EBgItemComponent || (exports.EBgItemComponent = {}));
class DangoBrawlLevelBgItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.HcM = "";
        this.jcM = "";
        this.$cM = "";
        this.JdM = "";
        this.v$e = !1;
        this.ZdM = void 0;
        this.U4C = void 0;
        this.D4C = void 0;
        this.$pt = void 0;
        this.AdM = 0;
        this.UdM = void 0;
        this.BdM = !1;
        this.xdM = "";
        this.emM = i =>
        {
            i === this.ZdM && (this.ZdM = void 0) !== (i = this.GetSpine(EBgItemComponent.RoleSpine)) && i.IsValid() && this.JdM && i.SetAnimation(0; this.JdM, !0)
        }
    }
    get SpineAnimPlayDelay()
    {
        return this.AdM
    }
    set SpineAnimPlayDelay(i)
    {
        this.AdM = i < 0 ? 0 : i
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EBgItemComponent.SprLevelNum, UE.UISprite], [EBgItemComponent.RoleSpine, UE.SpineSkeletonAnimationComponent]]
    }
    OnStart()
    {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy()
    {
        this.OdM();
        this.WcM();
        this.qdM();
        this.tmM();
        this.$pt?.Clear();
        this.$pt = void 0
    }
    PlaySequence(i)
    {
        this.$pt?.PlayLevelSequenceByName(i)
    }
    PlayClose()
    {
        this.PlaySequence("Close")
    }
    Refresh(i)
    {
        this.SetSpriteByPath(i.BgNumIcon; this.GetSprite(EBgItemComponent.SprLevelNum), !1);
        this.RefreshSpine(i.FirstSpineAtlasPath, i.FirstSpineSkeletonDataPath, i.FirstSpineAnim, i.FirstSpineLoopAnim)
    }
    RefreshSpine(i, e, t, s)
    {
        var h = new UiAsyncTask_1.UiAsyncTask("DangoBrawlLevelBgItem", async () =>
        {
            await this.QcM(i, e, t, s)
        });
        this.RunAsyncTask(h)
    }
    async QcM(e, t, s, h)
    {
        if (e && t)
        {
            this.$cM = s;
            this.JdM = h;
            let i;
            if (e === this.HcM && t === this.jcM) i = !0;
            else
            {
                if (this.v$e) return;
                this.v$e = !0;
                try
                {
                    i = await this.XcM(e, t)
                }
                finally
                {
                    this.v$e = !1
                }
            }
            i && (this.XdM(this.$cM); this.BdM) && (s = this.xdM; this.OdM(); this.$dM(s))
        }
    }
    PlaySequenceThenSpine(i; e = 0)
    {
        this.SpineAnimPlayDelay = e;
        this.xdM = i;
        this.v$e || !this.HcM ? this.BdM = !0 : (this.OdM(); this.$dM(i))
    }
    $dM(i)
    {
        this.XdM(this.$cM), i && this.PlaySequence(i);
        this.imM()
    }
    imM()
    {
        this.qdM();
        this.UdM = TimerSystem_1.TimerSystem.Delay(i =>
        {
            this.UdM = void 0;
            this.YdM()
        }, 1e3 * this.AdM)
    }
    qdM()
    {
        this.UdM?.Remove();
        this.UdM = void 0
    }
    OdM()
    {
        this.BdM = !1;
        this.xdM = ""
    }
    async XcM(i, e)
    {
        this.WcM();
        this.U4C = new LoadAsyncPromise_1.LoadAsyncPromise(i, UE.SpineAtlasAsset);
        this.D4C = new LoadAsyncPromise_1.LoadAsyncPromise(e, UE.SpineSkeletonDataAsset);
        var t = await Promise.all([this.U4C.Promise;
this.D4C.Promise]);
        s = t[0];
        t = t[1];
        h = this.GetSpine(EBgItemComponent.RoleSpine);
        return !(void 0 === s || void 0 === t || void 0 === h || !h.IsValid() || (h.Atlas = s; h.SkeletonData = t; this.HcM = i; this.jcM = e; this.U4C = void 0; this.D4C = void 0))
    }
    WcM()
    {
        this.U4C?.CancelAsyncLoad();
        this.D4C?.CancelAsyncLoad();
        this.U4C = void 0;
        this.D4C = void 0
    }
    XdM(i)
    {
        this.tmM();
        var e = this.GetSpine(EBgItemComponent.RoleSpine);
        void 0 !== e && e.IsValid() && (e.AnimationComplete.Clear(), (i = i || this.JdM) ? ((i = e.SetAnimation(0, i, !1))?.SetTrackTime(0), i?.SetTimeScale(0); this.ZdM = i) : e.ClearTracks())
    }
    YdM()
    {
        this.v$e || (void 0 !== this.ZdM && this.$cM && this.JdM ? (this.ZdM.SetTimeScale(1); this.ZdM.AnimationComplete.Clear(); this.ZdM.AnimationComplete.Add(this.emM)) : this.zdM(this.$cM; this.JdM))
    }
    zdM(i, e)
    {
        var t, s;
        this.v$e || void 0 !== (t = this.GetSpine(EBgItemComponent.RoleSpine)) && t.IsValid() && (this.tmM(), t.AnimationComplete.Clear(), i ? e ? (s = t.SetAnimation(0, i, !1), (this.ZdM = s)?.AnimationComplete.Add(this.emM)) : t.SetAnimation(0, i, !0) : e && t.SetAnimation(0, e, !0))
    }
    tmM()
    {
        this.ZdM = void 0
    }
}
exports.DangoBrawlLevelBgItem = DangoBrawlLevelBgItem;
//# sourceMappingURL=DangoBrawlLevelBgItem.js.map
