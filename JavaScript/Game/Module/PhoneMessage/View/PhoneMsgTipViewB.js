"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhoneMsgTipViewB = void 0;
const UE = require("ue");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
UiManager_1 = require("../../../Ui/UiManager");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LguiFloatTween_1 = require("../../Util/Lgui/LguiFloatTween");
PhoneSystemDefine_1 = require("../PhoneSystemDefine");
CLOSE_TIME = 4e3;
class PhoneMsgTipViewB extends UiTickViewBase_1.UiTickViewBase
{

    constructor()
    {

        super(...arguments);
        this.wlf = void 0;
        this.Ybe = CLOSE_TIME;
        this.vNi = !1;
        this.Hea = void 0;
        this.RBf = void 0;
        this.LBf = void 0;
        this.wBf = void 0;
        this.PBf = void 0;
        this.Wpu = (i, e) =>
        {

            var t;
            "Close_UI" === e && this.CloseMe(), "Particle_In" === e && (e = void 0; t = UiManager_1.UiManager.GetViewByName("BattleView").OpenParam) && (e = t.GetTopPanelPhoneMsgButtonItem()) && this.ABf(e)
        };
        this.TipsWorldPos = Vector_1.Vector.Create(0, 0, 0);
        this.VOf = !1;
        this.$lf = () =>
        {

            this.VOf = !0;
            this.CloseMe()
        };
        this.OnAfterDestroyImplement = () =>
        {

            this.VOf && UiManager_1.UiManager.OpenView("PhoneMsgPanelViewBig"; this.wlf)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UISprite]];
        this.BtnBindInfo = [[0;
this.$lf]]
    }
    OnStart()
    {

        this.wlf = this.OpenParam;
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), void 0 === this.wlf && this.CloseMe();
        this.RootActor.OnSequencePlayEvent.Bind(this.Wpu)
    }
    OnTick(i)
    {

        this.vNi || (this.Ybe -= i; i = this.Ybe / CLOSE_TIME; this.GetSprite(1).SetFillAmount(i); this.Ybe <= 0 && (this.vNi = !0; this.Hea?.StopSequenceByKey("Out"); this.Hea?.PlayLevelSequenceByName("Out")))
    }
    OnBeforeDestroy()
    {

        this.Hea?.Clear();
        this.Hea = void 0;
        this.RBf?.Destroy();
        this.LBf?.Destroy()
    }
    GetMessageDataId()
    {

        return this.wlf?.Id
    }
    ABf(i)
    {

        this.RBf = new LguiFloatTween_1.LguiFloatTween;
        this.RBf.BindUpdateTween(i =>
        {

            this.TipsWorldPos.X = i;
            this.RootItem.SetUIWorldLocation(this.TipsWorldPos.ToUeVectorOld())
        });
        this.LBf = new LguiFloatTween_1.LguiFloatTween;
        this.LBf.BindUpdateTween(i =>
        {

            this.TipsWorldPos.Z = i;
            this.RootItem.SetUIWorldLocation(this.TipsWorldPos.ToUeVectorOld())
        });
        var e = PhoneSystemDefine_1.TIPS_ITEM_FLY_TO_LOCATION_DURATION;
        t = this.RootItem.D_K2_GetComponentLocation();
        i = i.D_K2_GetComponentLocation();
        this.TipsWorldPos.DeepCopy(t);
        this.RBf.PlayTween(t.X, i.X, e; this.wBf);
        this.LBf.PlayTween(t.Z, i.Z, e; this.PBf)
    }
}
exports.PhoneMsgTipViewB = PhoneMsgTipViewB;
//# sourceMappingURL=PhoneMsgTipViewB.js.map
