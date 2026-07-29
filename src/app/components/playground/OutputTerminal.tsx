'use client';

import { Copy } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';

export interface ScenarioData {
  title?: string;
  platform: string;
  desc?: string;
  rawMessage: string;
  summary: string;
  reminder: string;
  urgency: string;
  urgencyClass: string;
  reply: string;
}

interface OutputTerminalProps {
  data: ScenarioData;
  onCopyReply: () => void;
  onAddCalendar: () => void;
}

export default function OutputTerminal({ data, onCopyReply, onAddCalendar }: OutputTerminalProps) {
  return (
    <div className="playground-output">
      <div className="output-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <StatusBadge text="OmniMind Engine" active={true} />
          <span className="tag-pill tag-urgent">{data.platform}</span>
        </div>
        <span className={`tag-pill ${data.urgencyClass}`}>{data.urgency}</span>
      </div>

      <div className="output-body">
        {/* Raw Message Stream */}
        <div className="output-section-block">
          <h6>Raw Incoming Message Stream</h6>
          <div style={{ 
            background: 'rgba(0,0,0,0.3)', 
            padding: '12px', 
            borderRadius: '8px', 
            border: '1px solid var(--border-color)', 
            fontFamily: 'monospace', 
            fontSize: '0.85rem' 
          }}>
            {data.rawMessage}
          </div>
        </div>

        {/* AI Key Summary */}
        <div className="output-section-block">
          <h6>AI Key Summary</h6>
          <p>{data.summary}</p>
        </div>

        {/* Calendar Reminder */}
        <div className="output-section-block">
          <h6>Extracted Smart Calendar Reminder</h6>
          <div className="reminder-item">
            <span>{data.reminder}</span>
            <button className="btn btn-sm btn-primary" onClick={onAddCalendar}>
              Add to Calendar
            </button>
          </div>
        </div>

        {/* Suggested Reply */}
        <div className="output-section-block">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <h6 style={{ margin: 0, color: 'var(--accent-purple)' }}>Suggested Quick Reply</h6>
            <button className="quick-reply-btn" onClick={onCopyReply}>
              <Copy size={14} />
              <span>Copy Reply Draft</span>
            </button>
          </div>
          <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>
            "{data.reply}"
          </p>
        </div>
      </div>
    </div>
  );
}
