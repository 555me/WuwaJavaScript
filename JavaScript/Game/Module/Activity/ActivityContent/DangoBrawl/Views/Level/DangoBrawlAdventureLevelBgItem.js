"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlAdventureLevelBgItem = exports.EBgItemComponent = void 0;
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
    i[i.TexRoleL = 1] = "TexRoleL";
    i[i.TexRoleR = 2] = "TexRoleR";
    i[i.RoleSpineLeft = 3] = "RoleSpineLeft";
    i[i.RoleSpineRight = 4] = "RoleSpineRight"
}(EBgItemComponent = exports.EBgItemComponent || (exports.EBgItemComponent = {}));
class DangoBrawlAdventureLevelBgItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.gZS = "";
        this.fZS = "";
        this.CZS = "";
        this.pZS = "";
        this.vZS = "";
        this.yZS = "";
        this.SZS = "";
        this.MZS = "";
        this.v$e = !1;
        this.EZS = void 0;
        this.IZS = void 0;
        this.TZS = void 0;
        this.RZS = void 0;
        this.wZS = void 0;
        this.LZS = void 0;
        this.$pt = void 0;
        this.PZS = 0;
        this.bZS = void 0;
        this.DZS = !1;
        this.AZS = "";
        this.UZS = i =>
        {
            i === this.EZS && (this.EZS = void 0) !== (i = this.GetSpine(EBgItemComponent.RoleSpineLeft)) && i.IsValid() && this.yZS && i.SetAnimation(0; this.yZS, !0)
        };
        this.BZS = i =>
        {
            i === this.IZS && (this.IZS = void 0) !== (i = this.GetSpine(EBgItemComponent.RoleSpineRight)) && i.IsValid() && this.MZS && i.SetAnimation(0; this.MZS, !0)
        }
    }
    get SpineAnimPlayDelay()
    {
        return this.PZS
    }
    set SpineAnimPlayDelay(i)
    {
        this.PZS = i < 0 ? 0 : i
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EBgItemComponent.SprLevelNum, UE.UISprite], [EBgItemComponent.TexRoleL, UE.UITexture], [EBgItemComponent.TexRoleR, UE.UITexture], [EBgItemComponent.RoleSpineLeft, UE.SpineSkeletonAnimationComponent], [EBgItemComponent.RoleSpineRight, UE.SpineSkeletonAnimationComponent]]
    }
    OnStart()
    {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy()
    {
        this.xZS();
        this.CancelLoadSpine();
        this.kZS();
        this.GZS();
        this.$pt?.Clear();
        this.$pt = void 0
    }
    PlaySequence(i)
    {
        this.$pt?.PlayLevelSequenceByName(i)
    }
    Refresh(i)
    {
        this.TrySetSpriteByPath(i.BgNumIcon; this.GetSprite(EBgItemComponent.SprLevelNum), !1);
        this.SetTextureByPath(i.AdventureLeftIcon; this.GetTexture(EBgItemComponent.TexRoleL));
        this.SetTextureByPath(i.AdventureRightIcon; this.GetTexture(EBgItemComponent.TexRoleR));
        this.RefreshSpine(i.FirstSpineAtlasPath, i.FirstSpineSkeletonDataPath, i.FirstSpineAnim, i.FirstSpineLoopAnim, i.SecondSpineAtlasPath, i.SecondSpineSkeletonDataPath, i.SecondSpineAnim, i.SecondSpineLoopAnim)
    }
    RefreshSpine(i, t, e, s, h, n, o, r)
    {
        var a = new UiAsyncTask_1.UiAsyncTask("DangoBrawlAdventureLevelBgItem", async () =>
        {
            await this.$JS(i, t, e, s, h, n, o, r)
        });
        this.RunAsyncTask(a)
    }
    async $JS(t, e, s, h, n, o, r, a)
    {
        var m = this.OZS(t, e);
        p = this.OZS(n, o);
        if (!m && !p)
        {
            this.vZS = s;
            this.yZS = h;
            this.SZS = r;
            this.MZS = a;
            let i = !1;
            m = this.qZS(t, e);
            p = this.FZS(n, o);
            if (m && p) i = !0;
            else
            {
                if (this.v$e) return;
                this.v$e = !0;
                try
                {
                    i = await this.LoadSpineAsync(t, e, n, o)
                }
                finally
                {
                    this.v$e = !1
                }
            }
            i && (this.NZS(); this.DZS) && (s = this.AZS; this.xZS(); this.VZS(s))
        }
    }
    PlaySequenceThenSpine(i; t = 0)
    {
        this.SpineAnimPlayDelay = t;
        this.AZS = i;
        this.v$e || !this.gZS ? this.DZS = !0 : (this.xZS(); this.VZS(i))
    }
    VZS(i)
    {
        this.NZS(), i && this.PlaySequence(i);
        this.HZS()
    }
    HZS()
    {
        this.kZS();
        this.bZS = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.bZS = void 0;
            this.jZS()
        }, 1e3 * this.PZS)
    }
    kZS()
    {
        this.bZS?.Remove();
        this.bZS = void 0
    }
    xZS()
    {
        this.DZS = !1;
        this.AZS = ""
    }
    async LoadSpineAsync(i, t, e, s)
    {
        this.CancelLoadSpine();
        this.TZS = new LoadAsyncPromise_1.LoadAsyncPromise(i, UE.SpineAtlasAsset);
        this.RZS = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.SpineSkeletonDataAsset);
        this.wZS = new LoadAsyncPromise_1.LoadAsyncPromise(e, UE.SpineAtlasAsset);
        this.LZS = new LoadAsyncPromise_1.LoadAsyncPromise(s, UE.SpineSkeletonDataAsset);
        var h = await Promise.all([this.TZS.Promise;
this.RZS.Promise;
this.wZS.Promise;
this.LZS.Promise]);
        n = this.GetSpine(EBgItemComponent.RoleSpineLeft);
        o = this.GetSpine(EBgItemComponent.RoleSpineRight);
        r = this.$ZS(h[0], h[1], n);
        a = this.$ZS(h[2], h[3], o);
        return !(!r || !a || (n.Atlas = h[0]; n.SkeletonData = h[1]; o.Atlas = h[2]; o.SkeletonData = h[3]; this.gZS = i; this.fZS = t; this.CZS = e; this.pZS = s; this.TZS = void 0; this.RZS = void 0; this.wZS = void 0; this.LZS = void 0))
    }
    CancelLoadSpine()
    {
        this.TZS?.CancelAsyncLoad();
        this.RZS?.CancelAsyncLoad();
        this.wZS?.CancelAsyncLoad();
        this.LZS?.CancelAsyncLoad();
        this.TZS = void 0;
        this.RZS = void 0;
        this.wZS = void 0;
        this.LZS = void 0
    }
    NZS()
    {
        this.WZS(this.GetSpine(EBgItemComponent.RoleSpineLeft); this.vZS; this.yZS, !0);
        this.WZS(this.GetSpine(EBgItemComponent.RoleSpineRight); this.SZS; this.MZS, !1)
    }
    WZS(i, t, e, s)
    {
        s ? this.EZS = void 0 : this.IZS = void 0, void 0 !== i && i.IsValid() && (i.AnimationComplete.Clear(), (t = t || e) ? ((e = i.SetAnimation(0, t, !1))?.SetTrackTime(0), e?.SetTimeScale(0), s ? this.EZS = e : this.IZS = e) : i.ClearTracks())
    }
    jZS()
    {
        this.v$e || (this.KZS(this.EZS; this.vZS; this.yZS, !0) || this.QZS(this.GetSpine(EBgItemComponent.RoleSpineLeft); this.vZS; this.yZS, !0); this.KZS(this.IZS; this.SZS; this.MZS, !1)) || this.QZS(this.GetSpine(EBgItemComponent.RoleSpineRight); this.SZS; this.MZS, !1)
    }
    KZS(i, t, e, s)
    {
        return !(void 0 === i || !t || !e || (i.SetTimeScale(1), i.AnimationComplete.Clear(), s ? i.AnimationComplete.Add(this.UZS) : i.AnimationComplete.Add(this.BZS), 0))
    }
    QZS(i, t, e, s)
    {
        var h;
        void 0 !== i && i.IsValid() && (s ? this.EZS = void 0 : this.IZS = void 0, i.AnimationComplete.Clear(), t ? e ? (h = i.SetAnimation(0, t, !1), s ? (this.EZS = h)?.AnimationComplete.Add(this.UZS) : (this.IZS = h)?.AnimationComplete.Add(this.BZS)) : i.SetAnimation(0, t, !0) : e && i.SetAnimation(0, e, !0))
    }
    GZS()
    {
        this.EZS = void 0;
        this.IZS = void 0
    }
    OZS(i, t)
    {
        return !i || !t
    }
    qZS(i, t)
    {
        return i === this.gZS && t === this.fZS
    }
    FZS(i, t)
    {
        return i === this.CZS && t === this.pZS
    }
    $ZS(i, t, e)
    {
        return void 0 !== i && void 0 !== t && void 0 !== e && e.IsValid()
    }
}
exports.DangoBrawlAdventureLevelBgItem = DangoBrawlAdventureLevelBgItem;
//# sourceMappingURL=DangoBrawlAdventureLevelBgItem.js.map
