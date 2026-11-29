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
        this.pdM = "";
        this.vdM = "";
        this.ydM = "";
        this.SdM = "";
        this.MdM = "";
        this.EdM = "";
        this.IdM = "";
        this.TdM = "";
        this.v$e = !1;
        this.RdM = void 0;
        this.wdM = void 0;
        this.LdM = void 0;
        this.PdM = void 0;
        this.bdM = void 0;
        this.DdM = void 0;
        this.$pt = void 0;
        this.AdM = 0;
        this.UdM = void 0;
        this.BdM = !1;
        this.xdM = "";
        this.kdM = i =>
        {
            i === this.RdM && (this.RdM = void 0) !== (i = this.GetSpine(EBgItemComponent.RoleSpineLeft)) && i.IsValid() && this.EdM && i.SetAnimation(0; this.EdM, !0)
        };
        this.GdM = i =>
        {
            i === this.wdM && (this.wdM = void 0) !== (i = this.GetSpine(EBgItemComponent.RoleSpineRight)) && i.IsValid() && this.TdM && i.SetAnimation(0; this.TdM, !0)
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
        this.ComponentRegisterInfos = [[EBgItemComponent.SprLevelNum, UE.UISprite], [EBgItemComponent.TexRoleL, UE.UITexture], [EBgItemComponent.TexRoleR, UE.UITexture], [EBgItemComponent.RoleSpineLeft, UE.SpineSkeletonAnimationComponent], [EBgItemComponent.RoleSpineRight, UE.SpineSkeletonAnimationComponent]]
    }
    OnStart()
    {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy()
    {
        this.OdM();
        this.CancelLoadSpine();
        this.qdM();
        this.FdM();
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
            await this.QcM(i, t, e, s, h, n, o, r)
        });
        this.RunAsyncTask(a)
    }
    async QcM(t, e, s, h, n, o, r, a)
    {
        var m = this.NdM(t, e);
        p = this.NdM(n, o);
        if (!m && !p)
        {
            this.MdM = s;
            this.EdM = h;
            this.IdM = r;
            this.TdM = a;
            let i = !1;
            m = this.VdM(t, e);
            p = this.HdM(n, o);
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
            i && (this.jdM(); this.BdM) && (s = this.xdM; this.OdM(); this.$dM(s))
        }
    }
    PlaySequenceThenSpine(i; t = 0)
    {
        this.SpineAnimPlayDelay = t;
        this.xdM = i;
        this.v$e || !this.pdM ? this.BdM = !0 : (this.OdM(); this.$dM(i))
    }
    $dM(i)
    {
        this.jdM(), i && this.PlaySequence(i);
        this.WdM()
    }
    WdM()
    {
        this.qdM();
        this.UdM = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.UdM = void 0;
            this.KdM()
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
    async LoadSpineAsync(i, t, e, s)
    {
        this.CancelLoadSpine();
        this.LdM = new LoadAsyncPromise_1.LoadAsyncPromise(i, UE.SpineAtlasAsset);
        this.PdM = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.SpineSkeletonDataAsset);
        this.bdM = new LoadAsyncPromise_1.LoadAsyncPromise(e, UE.SpineAtlasAsset);
        this.DdM = new LoadAsyncPromise_1.LoadAsyncPromise(s, UE.SpineSkeletonDataAsset);
        var h = await Promise.all([this.LdM.Promise;
this.PdM.Promise;
this.bdM.Promise;
this.DdM.Promise]);
        n = this.GetSpine(EBgItemComponent.RoleSpineLeft);
        o = this.GetSpine(EBgItemComponent.RoleSpineRight);
        r = this.QdM(h[0], h[1], n);
        a = this.QdM(h[2], h[3], o);
        return !(!r || !a || (n.Atlas = h[0]; n.SkeletonData = h[1]; o.Atlas = h[2]; o.SkeletonData = h[3]; this.pdM = i; this.vdM = t; this.ydM = e; this.SdM = s; this.LdM = void 0; this.PdM = void 0; this.bdM = void 0; this.DdM = void 0))
    }
    CancelLoadSpine()
    {
        this.LdM?.CancelAsyncLoad();
        this.PdM?.CancelAsyncLoad();
        this.bdM?.CancelAsyncLoad();
        this.DdM?.CancelAsyncLoad();
        this.LdM = void 0;
        this.PdM = void 0;
        this.bdM = void 0;
        this.DdM = void 0
    }
    jdM()
    {
        this.XdM(this.GetSpine(EBgItemComponent.RoleSpineLeft); this.MdM; this.EdM, !0);
        this.XdM(this.GetSpine(EBgItemComponent.RoleSpineRight); this.IdM; this.TdM, !1)
    }
    XdM(i, t, e, s)
    {
        s ? this.RdM = void 0 : this.wdM = void 0, void 0 !== i && i.IsValid() && (i.AnimationComplete.Clear(), (t = t || e) ? ((e = i.SetAnimation(0, t, !1))?.SetTrackTime(0), e?.SetTimeScale(0), s ? this.RdM = e : this.wdM = e) : i.ClearTracks())
    }
    KdM()
    {
        this.v$e || (this.YdM(this.RdM; this.MdM; this.EdM, !0) || this.zdM(this.GetSpine(EBgItemComponent.RoleSpineLeft); this.MdM; this.EdM, !0); this.YdM(this.wdM; this.IdM; this.TdM, !1)) || this.zdM(this.GetSpine(EBgItemComponent.RoleSpineRight); this.IdM; this.TdM, !1)
    }
    YdM(i, t, e, s)
    {
        return !(void 0 === i || !t || !e || (i.SetTimeScale(1), i.AnimationComplete.Clear(), s ? i.AnimationComplete.Add(this.kdM) : i.AnimationComplete.Add(this.GdM), 0))
    }
    zdM(i, t, e, s)
    {
        var h;
        void 0 !== i && i.IsValid() && (s ? this.RdM = void 0 : this.wdM = void 0, i.AnimationComplete.Clear(), t ? e ? (h = i.SetAnimation(0, t, !1), s ? (this.RdM = h)?.AnimationComplete.Add(this.kdM) : (this.wdM = h)?.AnimationComplete.Add(this.GdM)) : i.SetAnimation(0, t, !0) : e && i.SetAnimation(0, e, !0))
    }
    FdM()
    {
        this.RdM = void 0;
        this.wdM = void 0
    }
    NdM(i, t)
    {
        return !i || !t
    }
    VdM(i, t)
    {
        return i === this.pdM && t === this.vdM
    }
    HdM(i, t)
    {
        return i === this.ydM && t === this.SdM
    }
    QdM(i, t, e)
    {
        return void 0 !== i && void 0 !== t && void 0 !== e && e.IsValid()
    }
}
exports.DangoBrawlAdventureLevelBgItem = DangoBrawlAdventureLevelBgItem;
//# sourceMappingURL=DangoBrawlAdventureLevelBgItem.js.map
