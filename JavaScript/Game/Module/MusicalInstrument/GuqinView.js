"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuqinView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Info_1 = require("../../../Core/Common/Info");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiPanelBase_1 = require("../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../Ui/Base/UiSequencePlayer");
PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem");
GridProxyAbstract_1 = require("../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../Util/Layout/GenericLayout");
MusicalInstrumentBaseView_1 = require("./MusicalInstrumentBaseView");
class GuqinView extends MusicalInstrumentBaseView_1.MusicalInstrumentBaseView
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.nly = void 0;
        this.sly = void 0;
        this.hly = void 0;
        this.lly = 1;
        this.YDy = [];
        this.kFy = [];
        this.Etl = (t, e) =>
        {
            if (2 === e) this.OnGamepadChangePitch(1);
            else
                for (const i of this.YDy) i.Refresh(!0)
        };
        this._ly = () =>
        {
            var t = new GuqinQteItem;
            return t.GetKeyConfigCallback = this.uly, t
        };
        this.uly = (t, e) => this.GetSubModel().GetKeyConfig(t, e);
        this.cly = t =>
        {
            this.lly = t, (1 === this.lly ? this.sly : this.nly)?.SetToggleState(0, !0);
            for (const e of this.KeyItems)
                for (const i of e) i.RefreshMode(t);
            this.UiViewSequence?.PlayOrReplaySequenceByName("Switch")
        };
        this.AMo = () =>
        {
            this.Exit()
        };
        this.dpt = () =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(662)
        }
    }
    GetMusicalInstrumentType()
    {
        return 0
    }
    GetSubModel()
    {
        return ModelManager_1.ModelManager.MusicalInstrumentModel.GetSubModel(0)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UILayoutBase], [8, UE.UIItem], [9, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.nly = new GuqinModeToggleItem;
        this.nly.AudioType = 1;
        this.nly.SelectCallback = this.cly;
        this.sly = new GuqinModeToggleItem;
        this.sly.AudioType = 2;
        this.sly.SelectCallback = this.cly, await Promise.all([this.nly.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
this.sly.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.jCy()])
    }
    async jCy()
    {
        var t = [3, 4, 5];
        s = [];
        for (let i = 0; i < t.length; i++)
        {
            var r = this.GetItem(t[i]).GetAttachUIChildren();
            h = [];
            this.KeyItems[i] = h;
            for (let t = 0; e = r.Num(); t < e; t++)
            {
                var n = new GuqinKeyItem;
                n.RowIndex = i;
                n.ColumnIndex = t;
                n.OnPointerDownCallback = this.OnKeyItemPointerDown, h.push(n), s.push(n.CreateThenShowByActorAsync(r.Get(t).GetOwner()))
            }
            var e = new ZitherKeyGroupView;
            e.KeyItems = h;
            this.YDy.push(e), s.push(e.CreateThenShowByActorAsync(this.GetItem(t[i]).GetParentAsUIItem().GetOwner()))
        }
        await Promise.all(s)
    }
    OnStart()
    {
        this.Ore();
        this.GetItem(9)?.SetUIActive(!1);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.AMo);
        this.lqe.SetHelpCallBack(this.dpt);
        this.nly?.SetToggleState(1, !0);
        this.dly(), Info_1.Info.IsInGamepad() && this.OnGamepadChangePitch(1)
    }
    Ore()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl)
    }
    kre()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl)
    }
    dly()
    {
        var t = this.GetSubModel()?.GetQteData();
        void 0 === t ? (this.GetItem(6)?.SetUIActive(!1); this.GetItem(1)?.SetUIActive(!0); this.GetItem(2)?.SetUIActive(!0)) : (this.lqe?.SetUiActive(!1); this.GetItem(6)?.SetUIActive(!0); this.GetItem(1)?.SetUIActive(!1); this.GetItem(2)?.SetUIActive(!1); this.hly = new GenericLayout_1.GenericLayout(this.GetLayoutBase(7); this._ly; this.GetItem(8).GetOwner()); this.hly?.RefreshByData(t.ItemDataList); this.FocusCurrentQte())
    }
    OnQtePerformance(t, e, i)
    {
        i && this.hly?.RefreshWithoutDataSync()
    }
    PostAudioEventByIndex(t, e)
    {
        t = this.GetSubModel().GetKeyConfig(t, e);
        t && (e = 1 === this.lly ? t.FundamentalToneAudioEvent : t.OverToneAudioEvent, AudioSystem_1.AudioSystem.PostEvent(e, Global_1.Global.BaseCharacter), ControllerHolder_1.ControllerHolder.MusicalInstrumentController.SyncServerRequest(e))
    }
    OnGamepadChangePitch(e)
    {
        for (let t = 0; t < this.YDy.length; t++) this.YDy[t].Refresh(t === e)
    }
    OnGamepadPressPitch(t)
    {
        var e = this.kFy.indexOf(t);
        0 <= e && this.kFy.splice(e, 1);
        this.kFy.push(t);
        this.OnGamepadChangePitch(t)
    }
    OnGamepadReleasePitch(t)
    {
        t = this.kFy.indexOf(t), 0 <= t && this.kFy.splice(t, 1);
        t = 0 < this.kFy.length ? this.kFy[this.kFy.length - 1] : 1;
        this.OnGamepadChangePitch(t)
    }
    OnBeforeDestroy()
    {
        this.kre()
    }
}
exports.GuqinView = GuqinView;
class GuqinModeToggleItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.AudioType = 1;
        this.SelectCallback = void 0;
        this.kqe = t =>
        {
            1 === t && this.SelectCallback?.(this.AudioType)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UISprite], [2, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).bLockStateOnSelect = !0;
        this.SetToggleState(0, !0)
    }
    SetToggleState(t, e)
    {
        this.GetExtendToggle(0).SetToggleStateForce(t, e)
    }
}
class GuqinKeyItem extends MusicalInstrumentBaseView_1.MusicalInstrumentKeyItem
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0;
        this.Ngo = () =>
        {
            this.OnPointerDownCallback?.(this.RowIndex; this.ColumnIndex);
            this.SPe?.PlayOrReplaySequenceByName("Aftermath")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UISprite], [4, UE.UISprite], [8, UE.UIItem]]
    }
    OnStart()
    {
        this.GetButton(0)?.OnPointDownCallBack.Bind(this.Ngo);
        this.SPe = new UiSequencePlayer_1.UiSequencePlayer(this.GetButton(0).RootUIComp)
    }
    OnBeforeDestroy()
    {
        this.GetButton(0)?.OnPointDownCallBack.Unbind()
    }
    RefreshMode(t)
    {
        this.GetItem(1)?.SetUIActive(1 === t);
        this.GetItem(2)?.SetUIActive(2 === t)
    }
    OnQteFocus(t)
    {
        this.GetItem(8)?.SetUIActive(t)
    }
    OnQtePerformance(t)
    {
        this.SPe?.StopPrevSequence(!1, !0);
        this.SPe?.PlayOrReplaySequenceByName(t ? "Right" : "Wrong")
    }
    SetInteractive(t)
    {
        this.GetButton(0)?.SetSelfInteractive(t)
    }
}
class GuqinQteItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.GetKeyConfigCallback = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite], [2, UE.UIItem]]
    }
    Refresh(t, e, i)
    {
        this.GetSprite(1)?.SetUIActive(t.Finished);
        this.GetItem(2)?.SetUIActive(!t.Finished);
        this.GetSprite(0)?.SetUIActive(!1)
    }
}
class ZitherKeyGroupView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.KeyItems = void 0;
        this.Ean = !0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    Refresh(t)
    {
        if (this.GetItem(1)?.SetUIActive(!t), t !== this.Ean)
        {
            this.GetRootItem().PlayUIItemAlphaTween(this.Ean ? 1 : .5, t ? 1 : .5, .2);
            for (const e of this.KeyItems) e.SetInteractive(t);
            this.Ean = t
        }
    }
}
//# sourceMappingURL=GuqinView.js.map
