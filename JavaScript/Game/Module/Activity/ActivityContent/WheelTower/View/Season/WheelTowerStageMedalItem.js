"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerStageMedalItem = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
UiManager_1 = require("../../../../../../Ui/UiManager");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LguiIntTween_1 = require("../../../../../Util/Lgui/LguiIntTween");
SCORE_TWEEN_DURATION = .7;
class WheelTowerStageMedalItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.fGt = void 0;
        this.HFe = 0;
        this.DGv = 0;
        this.XGv = !1;
        this.xGv = 0;
        this.YGv = new LguiIntTween_1.LguiIntTween;
        this.kGv = void 0;
        this.Hea = void 0;
        this.zGv = i =>
        {
            this.GetText(6)?.SetText(i.toString())
        };
        this.JGv = () =>
        {
            var i = this.kGv;
            this.kGv = void 0, i?.SetResult(!0)
        };
        this.zav = () =>
        {
            var i;
            this.fGt && (i = {
                GroupId: this.fGt.GroupId,
                Index: this.GridIndex + 1
            }, UiManager_1.UiManager.OpenView("WheelTowerMedalDetailView", i))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UITexture], [4, UE.UIText], [5, UE.UITexture], [6, UE.UIText], [7, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.zav]]
    }
    OnStart()
    {
        this.YGv.SetCurrentEase(11);
        this.YGv.BindUpdateTween(this.zGv);
        this.YGv.BindCompleteTween(this.JGv);
        this.Hea = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy()
    {
        this.kGv?.SetResult(!0);
        this.kGv = void 0;
        this.YGv.Destroy()
    }
    SetPreviewMedalId(i)
    {
        this.XGv = !0;
        this.xGv = i;
        i = this.OGv();
        i && this.BMC(i)
    }
    Refresh(i, t, e)
    {
        this.fGt = i;
        this.Jav(i);
        i = ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(i.GroupId);
        i && (this.l3e(i, e); this.BMC(i))
    }
    async PlayScoreTweenAsync()
    {
        this.YGv.KillTween();
        this.kGv?.SetResult(!0);
        var i = this.HFe;
        i <= 0 ? this.GetText(6)?.SetText("0") : (this.GetText(6)?.SetText("0"); this.kGv = new CustomPromise_1.CustomPromise; this.YGv.PlayTween(0, i, SCORE_TWEEN_DURATION); this.YGv.SetCurrentEase(11), await this.kGv.Promise)
    }
    async PlayUnlockAsync()
    {
        var i, t;
        this.XGv && (i = this.xGv === this.DGv; this.XGv = !1, (t = this.OGv()) && this.BMC(t), !i) && 0 !== this.DGv && this.Hea && await this.Hea.PlaySequenceAsync("Unlock", new CustomPromise_1.CustomPromise)
    }
    OGv()
    {
        if (this.fGt) return ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(this.fGt.GroupId)
    }
    Jav(i)
    {
        var t = i.HideDetails ?? !1;
        this.GetButton(0)?.SetSelfInteractive(!i.DisableInteract);
        this.GetItem(2)?.SetUIActive(!t)
    }
    l3e(i, t)
    {
        this.GetText(4)?.SetText((t + 1).toString().padStart(2, "0"));
        this.HFe = i.Progress;
        this.GetText(6)?.SetText(i.Progress.toString())
    }
    BMC(i)
    {
        this.DGv = i.CurrentMedalId;
        var t = 0 === i.CurrentMedalId;
        i = this.XGv ? this.xGv : i.CurrentMedalId;
        e = 0 === i;
        this.GetItem(1)?.SetUIActive(e);
        this.GetItem(2)?.SetUIActive(!t);
        this.GetItem(7)?.SetUIActive(!t);
        this.GetTexture(5)?.SetUIActive(!e);
        this.GetTexture(3)?.SetUIActive(!e), e || (t = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetMedalConfigById(i)) && (this.SetTextureByPath(t.Icon; this.GetTexture(5)); this.SetTextureByPath(t.Background; this.GetTexture(3)))
    }
}
exports.WheelTowerStageMedalItem = WheelTowerStageMedalItem;
//# sourceMappingURL=WheelTowerStageMedalItem.js.map
