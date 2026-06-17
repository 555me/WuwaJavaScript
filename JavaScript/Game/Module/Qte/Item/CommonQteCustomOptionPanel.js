"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteCustomOptionPanel = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../Manager/ModelManager");
CommonQteSelectOptionContext_1 = require("../CommonQte/CommonQteSelectOptionContext");
CommonQteCustomOptionItem_1 = require("./CommonQteCustomOptionItem");
CommonQteItemBase_1 = require("./CommonQteItemBase");
class CommonQteCustomOptionPanel extends CommonQteItemBase_1.CommonQteItemBase
{
    constructor()
    {
        super(...arguments);
        this.pQc = 0;
        this.vQc = []
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    SetPreloadQte(t)
    {
        this.pQc = t
    }
    async OnBeforeStartAsync()
    {
        var t = ModelManager_1.ModelManager.CommonQteModel?.GetCommonQteConfig(this.pQc)?.BaseConfig.SelectOptionConfig;
        if (t)
        {
            var e = [];
            o = t.UIConfigList;
            for (let t = 0; t < o.Num(); t++)
            {
                var s = o.Get(t);
                n = new CommonQteCustomOptionItem_1.CommonQteCustomOptionItem;
                n.Init(t, s, this);
                this.vQc.push(n), e.push(n.CreateByResourceIdAsync("UiItem_QteBtnSingleTap"; this.GetRootItem()))
            }
            await Promise.all(e)
        }
    }
    OnStart()
    {
        super.OnStart();
        this.SetUiActive(!1)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        for (const t of this.vQc) t.Destroy();
        this.vQc.length = 0
    }
    IsContextMatched(t)
    {
        return t instanceof CommonQteSelectOptionContext_1.CommonQteSelectOptionContext
    }
    SetQteContext(t)
    {
        if (t instanceof CommonQteSelectOptionContext_1.CommonQteSelectOptionContext)
        {
            this.QteHandle = t.HandleId;
            this.CommonQteContext = t;
            for (const e of this.vQc) e.SetQteContext(t);
            this.SetQteActive(t);
            this.PlayQteStart()
        }
    }
    OnPlayQteStart()
    {
        this.IsQteStart = !0;
        this.IsQteInteractive = !0;
        this.SetUiActive(!0);
        for (const t of this.vQc) t.PlayQteStart()
    }
    OnHandleQteEnd()
    {
        for (const t of [...this.vQc]) t.PlayQteEnd()
    }
    OnOptionItemPlayEnded(t)
    {
        t = this.vQc.indexOf(t); -
        1 !== t && this.vQc.splice(t, 1);
        0 === this.vQc.length && this.Destroy()
    }
    OnTickQteItem(t)
    {
        if (!this.CommonQteContext.IsPermanent)
        {
            var e = this.CommonQteContext?.GetRemainingTimeProgress() ?? 1;
            for (const o of this.vQc) o.SetProgress(e)
        }
        if (ModelManager_1.ModelManager.CommonQteModel?.IsRefreshMode)
        {
            for (const s of this.vQc) s.RefreshUiOffset();
            this.IsAttaching && this.Reattach(this.CommonQteContext)
        }
    }
    IsUseBaseAction()
    {
        return !1
    }
}
exports.CommonQteCustomOptionPanel = CommonQteCustomOptionPanel;
//# sourceMappingURL=CommonQteCustomOptionPanel.js.map
