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
        this.HNS = "";
        this.jNS = "";
        this.$NS = "";
        this.WNS = "";
        this.KNS = "";
        this.QNS = "";
        this.XNS = "";
        this.YNS = "";
        this.v$e = !1;
        this.zNS = void 0;
        this.JNS = void 0;
        this.ZNS = void 0;
        this.e3S = void 0;
        this.t3S = void 0;
        this.i3S = void 0;
        this.$pt = void 0;
        this.r3S = 0;
        this.o3S = void 0;
        this.n3S = !1;
        this.s3S = "";
        this.a3S = i =>
        {
            i === this.zNS && (this.zNS = void 0) !== (i = this.GetSpine(EBgItemComponent.RoleSpineLeft)) && i.IsValid() && this.QNS && i.SetAnimation(0; this.QNS, !0)
        };
        this.h3S = i =>
        {
            i === this.JNS && (this.JNS = void 0) !== (i = this.GetSpine(EBgItemComponent.RoleSpineRight)) && i.IsValid() && this.YNS && i.SetAnimation(0; this.YNS, !0)
        }
    }
    get SpineAnimPlayDelay()
    {
        return this.r3S
    }
    set SpineAnimPlayDelay(i)
    {
        this.r3S = i < 0 ? 0 : i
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
        this.l3S();
        this.CancelLoadSpine();
        this._3S();
        this.u3S();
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
            await this.pNS(i, t, e, s, h, n, o, r)
        });
        this.RunAsyncTask(a)
    }
    async pNS(t, e, s, h, n, o, r, a)
    {
        var m = this.c3S(t, e);
        p = this.c3S(n, o);
        if (!m && !p)
        {
            this.KNS = s;
            this.QNS = h;
            this.XNS = r;
            this.YNS = a;
            let i = !1;
            m = this.d3S(t, e);
            p = this.m3S(n, o);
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
            i && (this.g3S(); this.n3S) && (s = this.s3S; this.l3S(); this.f3S(s))
        }
    }
    PlaySequenceThenSpine(i; t = 0)
    {
        this.SpineAnimPlayDelay = t;
        this.s3S = i;
        this.v$e || !this.HNS ? this.n3S = !0 : (this.l3S(); this.f3S(i))
    }
    f3S(i)
    {
        this.g3S(), i && this.PlaySequence(i);
        this.C3S()
    }
    C3S()
    {
        this._3S();
        this.o3S = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.o3S = void 0;
            this.p3S()
        }, 1e3 * this.r3S)
    }
    _3S()
    {
        this.o3S?.Remove();
        this.o3S = void 0
    }
    l3S()
    {
        this.n3S = !1;
        this.s3S = ""
    }
    async LoadSpineAsync(i, t, e, s)
    {
        this.CancelLoadSpine();
        this.ZNS = new LoadAsyncPromise_1.LoadAsyncPromise(i, UE.SpineAtlasAsset);
        this.e3S = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.SpineSkeletonDataAsset);
        this.t3S = new LoadAsyncPromise_1.LoadAsyncPromise(e, UE.SpineAtlasAsset);
        this.i3S = new LoadAsyncPromise_1.LoadAsyncPromise(s, UE.SpineSkeletonDataAsset);
        var h = await Promise.all([this.ZNS.Promise;
this.e3S.Promise;
this.t3S.Promise;
this.i3S.Promise]);
        n = this.GetSpine(EBgItemComponent.RoleSpineLeft);
        o = this.GetSpine(EBgItemComponent.RoleSpineRight);
        r = this.v3S(h[0], h[1], n);
        a = this.v3S(h[2], h[3], o);
        return !(!r || !a || (n.Atlas = h[0]; n.SkeletonData = h[1]; o.Atlas = h[2]; o.SkeletonData = h[3]; this.HNS = i; this.jNS = t; this.$NS = e; this.WNS = s; this.ZNS = void 0; this.e3S = void 0; this.t3S = void 0; this.i3S = void 0))
    }
    CancelLoadSpine()
    {
        this.ZNS?.CancelAsyncLoad();
        this.e3S?.CancelAsyncLoad();
        this.t3S?.CancelAsyncLoad();
        this.i3S?.CancelAsyncLoad();
        this.ZNS = void 0;
        this.e3S = void 0;
        this.t3S = void 0;
        this.i3S = void 0
    }
    g3S()
    {
        this.y3S(this.GetSpine(EBgItemComponent.RoleSpineLeft); this.KNS; this.QNS, !0);
        this.y3S(this.GetSpine(EBgItemComponent.RoleSpineRight); this.XNS; this.YNS, !1)
    }
    y3S(i, t, e, s)
    {
        s ? this.zNS = void 0 : this.JNS = void 0, void 0 !== i && i.IsValid() && (i.AnimationComplete.Clear(), (t = t || e) ? ((e = i.SetAnimation(0, t, !1))?.SetTrackTime(0), e?.SetTimeScale(0), s ? this.zNS = e : this.JNS = e) : i.ClearTracks())
    }
    p3S()
    {
        this.v$e || (this.S3S(this.zNS; this.KNS; this.QNS, !0) || this.M3S(this.GetSpine(EBgItemComponent.RoleSpineLeft); this.KNS; this.QNS, !0); this.S3S(this.JNS; this.XNS; this.YNS, !1)) || this.M3S(this.GetSpine(EBgItemComponent.RoleSpineRight); this.XNS; this.YNS, !1)
    }
    S3S(i, t, e, s)
    {
        return !(void 0 === i || !t || !e || (i.SetTimeScale(1), i.AnimationComplete.Clear(), s ? i.AnimationComplete.Add(this.a3S) : i.AnimationComplete.Add(this.h3S), 0))
    }
    M3S(i, t, e, s)
    {
        var h;
        void 0 !== i && i.IsValid() && (s ? this.zNS = void 0 : this.JNS = void 0, i.AnimationComplete.Clear(), t ? e ? (h = i.SetAnimation(0, t, !1), s ? (this.zNS = h)?.AnimationComplete.Add(this.a3S) : (this.JNS = h)?.AnimationComplete.Add(this.h3S)) : i.SetAnimation(0, t, !0) : e && i.SetAnimation(0, e, !0))
    }
    u3S()
    {
        this.zNS = void 0;
        this.JNS = void 0
    }
    c3S(i, t)
    {
        return !i || !t
    }
    d3S(i, t)
    {
        return i === this.HNS && t === this.jNS
    }
    m3S(i, t)
    {
        return i === this.$NS && t === this.WNS
    }
    v3S(i, t, e)
    {
        return void 0 !== i && void 0 !== t && void 0 !== e && e.IsValid()
    }
}
exports.DangoBrawlAdventureLevelBgItem = DangoBrawlAdventureLevelBgItem;
//# sourceMappingURL=DangoBrawlAdventureLevelBgItem.js.map
