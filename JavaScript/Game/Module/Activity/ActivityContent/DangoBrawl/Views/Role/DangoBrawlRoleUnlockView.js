"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlRoleUnlockView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
LoadAsyncPromise_1 = require("../../../../../UiComponent/LoadAsyncPromise");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
class DangoBrawlRoleUnlockView extends UiViewBase_1.UiViewBase
{
    constructor(i)
    {
        super(i);
        this.dFe = 0;
        this.$xi = void 0;
        this.gNS = "";
        this.v$e = !1;
        this.U4C = void 0;
        this.D4C = void 0;
        this.hJt = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.SpineSkeletonAnimationComponent], [2, UE.UITexture], [3, UE.UIText]];
        this.BtnBindInfo = [[0;
this.hJt]]
    }
    OnStart()
    {
        var i = this.OpenParam instanceof DangoBrawlInterface_1.DangoBrawlRoleUnlockViewOpenData ? this.OpenParam : void 0;
        i instanceof DangoBrawlInterface_1.DangoBrawlRoleUnlockViewOpenData && (this.dFe = i.RoleId; this.$xi = i.OnCloseCallback);
        this.Og()
    }
    OnBeforeDestroy()
    {
        this.f3v();
        var i = this.$xi;
        this.$xi = void 0, i?.()
    }
    Og()
    {
        this.dFe <= 0 || (this.O4S(); this.P3l(this.dFe))
    }
    O4S()
    {
        var i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(this.dFe);
        void 0 !== i && void 0 !== (i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(i.OccupationId)) && (this.SetTextureByPath(i.Icon; this.GetTexture(2)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i.Name))
    }
    P3l(i)
    {
        var e = new UiAsyncTask_1.UiAsyncTask("DangoBrawlRoleUnlockView", async () =>
        {
            await this.Osy(i)
        });
        this.RunAsyncTask(e)
    }
    async Osy(e)
    {
        if (!(e <= 0 || this.v$e))
        {
            var s = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e);
            if (void 0 !== s)
            {
                this.gNS = s.UnlockSpineAnim ?? "";
                let i = !(this.v$e = !0);
                try
                {
                    i = await this.p3v(e)
                }
                finally
                {
                    this.v$e = !1
                }
                i && this.yNS(this.gNS)
            }
        }
    }
    async p3v(i)
    {
        var i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(i);
        e = i.UnlockSpineAtlasPath;
        i = i.UnlockSpineSkeletonDataPath;
        if (!e || !i) return !1;
        this.f3v();
        this.U4C = new LoadAsyncPromise_1.LoadAsyncPromise(e, UE.SpineAtlasAsset);
        this.D4C = new LoadAsyncPromise_1.LoadAsyncPromise(i, UE.SpineSkeletonDataAsset);
        var e = await Promise.all([this.U4C.Promise;
this.D4C.Promise]);
        i = e[0];
        e = e[1];
        s = this.GetSpine(1);
        return !(void 0 === i || void 0 === e || void 0 === s || !s.IsValid() || (s.Atlas = i; s.SkeletonData = e; this.U4C = void 0; this.D4C = void 0))
    }
    f3v()
    {
        this.U4C?.CancelAsyncLoad();
        this.D4C?.CancelAsyncLoad();
        this.U4C = void 0;
        this.D4C = void 0
    }
    yNS(i)
    {
        var e;
        !this.v$e && i && void 0 !== (e = this.GetSpine(1)) && e.IsValid() && e.SetAnimation(0, i, !0)
    }
}
exports.DangoBrawlRoleUnlockView = DangoBrawlRoleUnlockView;
//# sourceMappingURL=DangoBrawlRoleUnlockView.js.map
