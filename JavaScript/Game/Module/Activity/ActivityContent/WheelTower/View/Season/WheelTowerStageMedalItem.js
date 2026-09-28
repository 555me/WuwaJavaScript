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
        this.tjv = 0;
        this.Cjv = !1;
        this.ijv = 0;
        this.pjv = new LguiIntTween_1.LguiIntTween;
        this.ojv = void 0;
        this.Hea = void 0;
        this.vjv = i =>
        {
            this.GetText(6)?.SetText(i.toString())
        };
        this.yjv = () =>
        {
            var i = this.ojv;
            this.ojv = void 0, i?.SetResult(!0)
        };
        this.Y_v = () =>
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
this.Y_v]]
    }
    OnStart()
    {
        this.pjv.SetCurrentEase(11);
        this.pjv.BindUpdateTween(this.vjv);
        this.pjv.BindCompleteTween(this.yjv);
        this.Hea = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy()
    {
        this.ojv?.SetResult(!0);
        this.ojv = void 0;
        this.pjv.Destroy()
    }
    SetPreviewMedalId(i)
    {
        this.Cjv = !0;
        this.ijv = i;
        i = this.ajv();
        i && this.BMC(i)
    }
    Refresh(i, t, e)
    {
        this.fGt = i;
        this.z_v(i);
        i = ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(i.GroupId);
        i && (this.l3e(i, e); this.BMC(i))
    }
    async PlayScoreTweenAsync()
    {
        this.pjv.KillTween();
        this.ojv?.SetResult(!0);
        var i = this.HFe;
        i <= 0 ? this.GetText(6)?.SetText("0") : (this.GetText(6)?.SetText("0"); this.ojv = new CustomPromise_1.CustomPromise; this.pjv.PlayTween(0, i, SCORE_TWEEN_DURATION); this.pjv.SetCurrentEase(11), await this.ojv.Promise)
    }
    async PlayUnlockAsync()
    {
        var i, t;
        this.Cjv && (i = this.ijv === this.tjv; this.Cjv = !1, (t = this.ajv()) && this.BMC(t), !i) && 0 !== this.tjv && this.Hea && await this.Hea.PlaySequenceAsync("Unlock", new CustomPromise_1.CustomPromise)
    }
    ajv()
    {
        if (this.fGt) return ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(this.fGt.GroupId)
    }
    z_v(i)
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
        this.tjv = i.CurrentMedalId;
        var t = 0 === i.CurrentMedalId;
        i = this.Cjv ? this.ijv : i.CurrentMedalId;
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
