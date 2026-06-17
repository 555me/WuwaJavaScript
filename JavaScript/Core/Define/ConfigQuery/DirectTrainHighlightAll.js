"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configDirectTrainHighlightAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    DirectTrainHighlight_1 = require("../Config/DirectTrainHighlight"),
    DB = "db_directtrain.db",
    FILE = "j.剧情直通车活动.xlsx",
    TABLE = "DirectTrainHighlight",
    COMMAND = "select BinData from `DirectTrainHighlight`",
    KEY_PREFIX = "DirectTrainHighlightAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDirectTrainHighlightAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configDirectTrainHighlightAll.GetConfigList");
exports.configDirectTrainHighlightAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i = !0) => {
        var t;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), t =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (i) {
                var n = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), e
            }
            const e = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var o = void 0;
                if ([t, o] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !t)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                o = DirectTrainHighlight_1.DirectTrainHighlight.getRootAsDirectTrainHighlight(new byte_buffer_1
                    .ByteBuffer(new Uint8Array(o.buffer)));
                e.push(o)
            }
            return i && (n = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(n, e, e.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DirectTrainHighlightAll.js.map
