"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOccupationTitleItem = exports.EItemComponent = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
LoadAsyncPromise_1 = require("../../../../../UiComponent/LoadAsyncPromise");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
var EItemComponent;
! function (t)
{
    t[t.SprRole = 0] = "SprRole";
    t[t.TxtMainTitle = 1] = "TxtMainTitle";
    t[t.TxtSubTitle = 2] = "TxtSubTitle";
    t[t.TogItem = 3] = "TogItem";
    t[t.SpineRole = 4] = "SpineRole"
}(EItemComponent = exports.EItemComponent || (exports.EItemComponent = {}));
class DangoBrawlOccupationTitleItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.tsM = 0;
        this.OnClickToggleBack = void 0;
        this.IsCurrentOccupation = void 0;
        this.HcM = "";
        this.jcM = "";
        this.$cM = "";
        this.v$e = !1;
        this.U4C = void 0;
        this.D4C = void 0;
        this.gke = () => !0 !== this.IsCurrentOccupation?.(this.tsM);
        this.N8e = t =>
        {
            this.OnClickToggleBack?.(this.GridIndex; this.tsM)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EItemComponent.SprRole, UE.UISprite], [EItemComponent.TxtMainTitle, UE.UIText], [EItemComponent.TxtSubTitle, UE.UIText], [EItemComponent.TogItem, UE.UIExtendToggle], [EItemComponent.SpineRole, UE.SpineSkeletonAnimationComponent]];
        this.BtnBindInfo = [[EItemComponent.TogItem;
this.N8e]]
    }
    OnStart()
    {
        var t = this.GetExtendToggle(EItemComponent.TogItem);
        t?.CanExecuteChange.Unbind(), t?.CanExecuteChange.Bind(this.gke)
    }
    OnBeforeDestroy()
    {
        this.WcM()
    }
    Refresh(t, i, e)
    {
        this.tsM = t;
        t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(this.tsM);
        let s = 0;
        1 < t.IconTitle.length && (o = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(); s = o);
        var o = t.IconTitle[s],
            [o, n] = (this.SetSpriteByPath(o; this.GetSprite(EItemComponent.SprRole), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(EItemComponent.TxtMainTitle), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(EItemComponent.TxtSubTitle), t.RoleName); this.KcM(t));
        t = t.SpineAnim ?? "";
        this.RAr(o, n, t);
        this.EUt(i)
    }
    KcM(t)
    {
        var i = t.SpineAtlasPaths.length;
        e = t.SpineSkeletonDataPaths.length;
        if (i <= 0 || e <= 0) return ["", ""];
        let s = 0;
        i = (s = 1 < i && ((s = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender()) < 0 || s >= i) ? 0 : s) < e ? s : 0;
        return [t.SpineAtlasPaths[s] ?? "", t.SpineSkeletonDataPaths[i] ?? ""]
    }
    RAr(t, i, e)
    {
        this.QcM(t, i, e)
    }
    async QcM(i, e, s)
    {
        if (i && e)
        {
            this.$cM = s;
            let t = !1;
            if (i === this.HcM && e === this.jcM) t = !0;
            else
            {
                if (this.v$e) return;
                this.v$e = !0;
                try
                {
                    t = await this.XcM(i, e)
                }
                finally
                {
                    this.v$e = !1
                }
            }
            t && this.YcM(this.$cM)
        }
    }
    async XcM(t, i)
    {
        this.WcM();
        this.U4C = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.SpineAtlasAsset);
        this.D4C = new LoadAsyncPromise_1.LoadAsyncPromise(i, UE.SpineSkeletonDataAsset);
        var e = await Promise.all([this.U4C.Promise;
this.D4C.Promise]);
        s = e[0];
        e = e[1];
        o = this.GetSpine(EItemComponent.SpineRole);
        return !(void 0 === s || void 0 === e || void 0 === o || !o.IsValid() || (o.Atlas = s; o.SkeletonData = e; this.HcM = t; this.jcM = i; this.U4C = void 0; this.D4C = void 0))
    }
    WcM()
    {
        this.U4C?.CancelAsyncLoad();
        this.D4C?.CancelAsyncLoad();
        this.U4C = void 0;
        this.D4C = void 0
    }
    PlaySpine()
    {
        this.YcM(this.$cM)
    }
    YcM(t)
    {
        var i;
        !this.v$e && t && void 0 !== (i = this.GetSpine(EItemComponent.SpineRole)) && i.IsValid() && i.SetAnimation(0, t, !0)
    }
    OnSelected(t)
    {
        this.EUt(!0);
        this.PlaySpine()
    }
    OnDeselected(t)
    {
        this.EUt(!1)
    }
    EUt(t)
    {
        t = t ? 1 : 0;
        this.GetExtendToggle(EItemComponent.TogItem)?.SetToggleStateForce(t)
    }
}
exports.DangoBrawlOccupationTitleItem = DangoBrawlOccupationTitleItem;
//# sourceMappingURL=DangoBrawlOccupationTitleItem.js.map
